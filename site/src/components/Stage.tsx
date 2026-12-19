import { useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import { PARTS } from '../data/parts';
import type { Chapter, FlowMode, Lang, PartId } from '../data/types';
import { UI } from '../data/ui';
import type { SimConfig } from '../sim/model';
import { DroneScene, type CameraPose, type ScreenAnchor } from '../three/DroneScene';
import {
  ROUTE,
  ROUTE_DEFAULTS,
  ROUTE_LIMITS,
  clampRoutePoint,
  clampRouteSettings,
  routeDistanceM,
  routeTimeS,
  type RoutePoint,
  type RouteSettings,
} from '../three/routeLayer';
import { Icon } from './Icon';
import '../styles/route.css';

export interface StageHandle {
  setCamera(pose: CameraPose, animate?: boolean): void;
  resetView(exploded: boolean): void;
  rotateBy(a: number): void;
  zoomBy(f: number): void;
  panBy(dx: number, dz: number): void;
}

/** Route-mode API implemented by DroneScene (kept optional for graceful fallback). */
interface RouteSceneExt {
  setRouteMode?(on: boolean): void;
  setRouteWaypoints?(points: RoutePoint[]): void;
  setRouteSettings?(settings: RouteSettings): void;
  playRoute?(): void;
  stopRoute?(): void;
  fitRouteView?(): void;
  getCameraPose?(): CameraPose;
}

/** Persistent route flight settings (clamped/sanitized on load). */
const ROUTE_SETTINGS_KEY = 'drone-route-settings-v1';

function loadRouteSettings(): RouteSettings {
  if (typeof window === 'undefined') return { ...ROUTE_DEFAULTS };
  try {
    const raw = window.localStorage.getItem(ROUTE_SETTINGS_KEY);
    if (!raw) return { ...ROUTE_DEFAULTS };
    return clampRouteSettings(JSON.parse(raw));
  } catch {
    return { ...ROUTE_DEFAULTS };
  }
}

/** Default waypoint slots for the keyboard/click "add point" button. */
const ROUTE_SLOTS: RoutePoint[] = [
  { x: 1.4, z: -1.2 },
  { x: 2.3, z: 0.3 },
  { x: 1.5, z: 1.5 },
  { x: -0.3, z: 1.9 },
  { x: -1.9, z: 1.2 },
  { x: -2.3, z: -0.5 },
  { x: -0.9, z: -1.8 },
  { x: 0.6, z: 0.7 },
  { x: -0.6, z: 0.9 },
  { x: 0.4, z: -0.5 },
];

interface Props {
  lang: Lang;
  chapter: Chapter;
  selectedPart: PartId | null;
  hoveredPart: PartId | null;
  explode: number;
  flow: FlowMode;
  labels: boolean;
  reduceMotion: boolean;
  config: SimConfig;
  handleRef: RefObject<StageHandle | null>;
  modelView: boolean;
  onEnterRoute: () => void;
  onSelectPart: (id: PartId | null) => void;
  onHoverPart: (id: PartId | null) => void;
  onToggleExplode: () => void;
  onCycleFlow: () => void;
  onToggleLabels: () => void;
  onReady: () => void;
}

const WIDE_BP = 790;
const DOCK_BP = 540;
const INTRO_PARTS: PartId[] = ['battery', 'motor', 'camera', 'fc'];

/** Parts that belong to the scene preset of a chapter (empty chapters fall back to hero parts). */
export function chapterSceneParts(chapter: Chapter): PartId[] {
  if (chapter.parts.length > 0) return chapter.parts;
  if (chapter.id === 'intro') return INTRO_PARTS;
  return [];
}

const clamp = (v: number, a: number, b: number) => Math.min(Math.max(v, a), Math.max(a, b));

const CALLOUT_MARGIN = 16;
const CALLOUT_GAP = 8;
const CALLOUT_OBSTACLE_PAD = 16;
interface CalloutBox {
  id: PartId;
  el: HTMLButtonElement;
  left: number;
  top: number;
  w: number;
  h: number;
}
interface LayoutObstacle {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export function Stage(props: Props) {
  const {
    lang,
    chapter,
    selectedPart,
    hoveredPart,
    explode,
    flow,
    labels,
    reduceMotion,
    config,
    handleRef,
    modelView,
    onToggleExplode,
    onCycleFlow,
    onToggleLabels,
  } = props;
  const t = UI[lang];

  const hostRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<DroneScene | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [size, setSize] = useState({ w: 0, h: 0 });

  // Route mode (top-down waypoint navigation) lives entirely inside the stage.
  const [routeMode, setRouteMode] = useState(false);
  const [routePoints, setRoutePoints] = useState<RoutePoint[]>([]);
  const [routePlaying, setRoutePlaying] = useState(false);
  const [routeSettings, setRouteSettings] = useState<RouteSettings>(() => loadRouteSettings());
  const [settingsOpen, setSettingsOpen] = useState(false);
  const routeModeRef = useRef(false);
  routeModeRef.current = routeMode;
  const routePlayingRef = useRef(false);
  routePlayingRef.current = routePlaying;
  const routeSettingsRef = useRef(routeSettings);
  routeSettingsRef.current = routeSettings;
  const settingsOpenRef = useRef(settingsOpen);
  settingsOpenRef.current = settingsOpen;
  const routeSettingsBtnRef = useRef<HTMLButtonElement | null>(null);
  const routePointsRef = useRef<RoutePoint[]>(routePoints);
  routePointsRef.current = routePoints;
  const routePrevPose = useRef<CameraPose | null>(null);
  const routeEvents = useRef<{ onPoint: (p: RoutePoint) => void; onDone: () => void }>({
    onPoint: () => {},
    onDone: () => {},
  });
  const routeActions = useRef<{ enter: () => void; exit: (restoreCamera: boolean) => void }>({
    enter: () => {},
    exit: () => {},
  });

  const live = useRef(props);
  live.current = props;
  const readyRef = useRef(false);
  readyRef.current = ready;

  // ---------------------------------------------------------------- route mode
  const sceneRoute = () => sceneRef.current as unknown as (DroneScene & RouteSceneExt) | null;

  const updateRouteSettings = (patch: Partial<RouteSettings>) => {
    setRouteSettings((prev) => clampRouteSettings({ ...prev, ...patch }));
  };

  const closeRouteSettings = (restoreFocus = false) => {
    settingsOpenRef.current = false;
    setSettingsOpen(false);
    if (restoreFocus) routeSettingsBtnRef.current?.focus();
  };

  const handleRoutePoint = (p: RoutePoint) => {
    if (!routeModeRef.current || routePlayingRef.current) return;
    const pt = clampRoutePoint(p);
    setRoutePoints((prev) => {
      const near = prev.findIndex((q) => Math.hypot(q.x - pt.x, q.z - pt.z) < 0.2);
      let next: RoutePoint[];
      if (near >= 0) next = prev.filter((_, i) => i !== near);
      else if (prev.length < ROUTE.maxPoints) next = [...prev, pt];
      else return prev;
      routePointsRef.current = next;
      return next;
    });
  };

  const handleRouteDone = () => {
    routePlayingRef.current = false;
    setRoutePlaying(false);
  };

  const addRouteSlot = () => {
    if (routePlayingRef.current) return;
    setRoutePoints((prev) => {
      if (prev.length >= ROUTE.maxPoints) return prev;
      const free = ROUTE_SLOTS.find((s) => !prev.some((q) => Math.hypot(q.x - s.x, q.z - s.z) < 0.35));
      if (!free) return prev;
      const next = [...prev, clampRoutePoint(free)];
      routePointsRef.current = next;
      return next;
    });
  };

  const clearRoutePoints = () => {
    if (routePlayingRef.current) return;
    routePointsRef.current = [];
    setRoutePoints([]);
    sceneRoute()?.setRouteWaypoints?.([]);
  };

  const toggleRoutePlay = () => {
    const sc = sceneRoute();
    if (routePlayingRef.current) {
      sc?.stopRoute?.();
      routePlayingRef.current = false;
      setRoutePlaying(false);
      return;
    }
    if (routePointsRef.current.length === 0 || !sc?.playRoute) return;
    sc.setRouteSettings?.(routeSettingsRef.current);
    sc.setRouteWaypoints?.(routePointsRef.current);
    sc.playRoute();
    routePlayingRef.current = true;
    setRoutePlaying(true);
  };

  const enterRoute = () => {
    if (routeModeRef.current || !readyRef.current) return;
    const sc = sceneRoute();
    if (!sc?.getCameraPose || !sc.setRouteMode) return;
    // Route navigation needs its HUD and card panel, so leave scene-only model view first.
    if (live.current.modelView) live.current.onEnterRoute();
    routePrevPose.current = sc.getCameraPose();
    live.current.onSelectPart(null);
    live.current.onHoverPart(null);
    routePlayingRef.current = false;
    setRoutePlaying(false);
    closeRouteSettings(false);
    routeModeRef.current = true;
    setRouteMode(true);
    sc.setRouteSettings?.(routeSettingsRef.current);
    sc.setRouteWaypoints?.(routePointsRef.current);
    sc.setRouteMode(true);
    sc.fitRouteView?.();
  };

  const exitRoute = (restoreCamera: boolean) => {
    if (!routeModeRef.current) return;
    const sc = sceneRoute();
    sc?.stopRoute?.();
    routePlayingRef.current = false;
    setRoutePlaying(false);
    closeRouteSettings(false);
    routeModeRef.current = false;
    setRouteMode(false);
    sc?.setRouteMode?.(false);
    if (restoreCamera) {
      const prev = routePrevPose.current;
      if (prev) sc?.setCamera(prev, true);
      else sc?.resetView?.(live.current.explode > 0.85);
    }
    routePrevPose.current = null;
  };

  routeEvents.current.onPoint = handleRoutePoint;
  routeEvents.current.onDone = handleRouteDone;
  routeActions.current.enter = enterRoute;
  routeActions.current.exit = exitRoute;

  const routeStats = useMemo(() => {
    if (routePoints.length === 0) return { dist: '0', time: '0' };
    const d = Math.round(routeDistanceM(routePoints));
    const s = routeTimeS(routePoints, routeSettings.speedMps);
    const t = s < 100 ? s.toFixed(1).replace('.', lang === 'ru' ? ',' : '.') : String(Math.round(s));
    return { dist: String(d), time: t };
  }, [routePoints, lang, routeSettings.speedMps]);

  const baseParts = useMemo(() => chapterSceneParts(chapter), [chapter]);
  const baseKey = baseParts.join(',');

  // ---------------------------------------------------------------- scene lifecycle
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let scene: DroneScene;
    try {
      const callbacks = {
        onSelect: (id: PartId | null) => live.current.onSelectPart(id),
        onHover: (id: PartId | null) => live.current.onHoverPart(id),
        onRoutePoint: (p: RoutePoint) => routeEvents.current.onPoint(p),
        onRouteDone: () => routeEvents.current.onDone(),
      } as unknown as ConstructorParameters<typeof DroneScene>[1];
      scene = new DroneScene(host, callbacks);
    } catch (err) {
      console.error('WebGL init failed', err);
      setFailed(true);
      return;
    }
    sceneRef.current = scene;
    const cur = live.current;
    scene.setSelected(cur.selectedPart);
    scene.setHovered(cur.hoveredPart);
    scene.setChapterParts(chapterSceneParts(cur.chapter));
    scene.setExplode(cur.explode);
    scene.setFlow(cur.flow);
    scene.setSimConfig(cur.config);
    scene.setRouteSettings(routeSettingsRef.current);
    scene.setReducedMotion(cur.reduceMotion);
    handleRef.current = {
      setCamera: (pose, animate = true) => sceneRef.current?.setCamera(pose, animate),
      resetView: (ex) => sceneRef.current?.resetView(ex),
      rotateBy: (a) => sceneRef.current?.rotateBy(a),
      zoomBy: (f) => sceneRef.current?.zoomBy(f),
      panBy: (dx, dz) => sceneRef.current?.panBy(dx, dz),
    };
    setReady(true);
    live.current.onReady();
    return () => {
      handleRef.current = null;
      sceneRef.current = null;
      scene.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---------------------------------------------------------------- state sync
  useEffect(() => {
    if (ready) sceneRef.current?.setSelected(selectedPart);
  }, [selectedPart, ready]);

  useEffect(() => {
    if (ready) sceneRef.current?.setHovered(hoveredPart);
  }, [hoveredPart, ready]);

  useEffect(() => {
    if (ready) sceneRef.current?.setChapterParts(baseParts);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [baseKey, ready]);

  useEffect(() => {
    if (ready) sceneRef.current?.setExplode(explode);
  }, [explode, ready]);

  useEffect(() => {
    if (ready) sceneRef.current?.setFlow(flow);
  }, [flow, ready]);

  useEffect(() => {
    if (ready) sceneRef.current?.setSimConfig(config);
  }, [config, ready]);

  useEffect(() => {
    if (ready) sceneRef.current?.setReducedMotion(reduceMotion);
  }, [reduceMotion, ready]);

  // Route settings: persist safely and push live to the scene (idle or flying).
  useEffect(() => {
    try {
      window.localStorage.setItem(ROUTE_SETTINGS_KEY, JSON.stringify(routeSettings));
    } catch {
      /* storage unavailable (private mode) */
    }
  }, [routeSettings]);

  useEffect(() => {
    if (ready) sceneRef.current?.setRouteSettings(routeSettings);
  }, [routeSettings, ready]);

  // Route mode: keep waypoints in sync, fit the top-down view, leave on chapter change.
  useEffect(() => {
    if (ready) (sceneRef.current as unknown as (DroneScene & RouteSceneExt) | null)?.setRouteWaypoints?.(routePoints);
  }, [routePoints, ready]);

  useEffect(() => {
    if (!ready || !routeMode) return;
    (sceneRef.current as unknown as (DroneScene & RouteSceneExt) | null)?.fitRouteView?.();
  }, [ready, routeMode, size.w, size.h]);

  useEffect(() => {
    if (routeModeRef.current) routeActions.current.exit(false);
  }, [chapter.id]);

  // Scene-only model view has no route HUD: leave route navigation if it was active.
  useEffect(() => {
    if (modelView && routeModeRef.current) routeActions.current.exit(true);
  }, [modelView]);

  // ---------------------------------------------------------------- global shortcuts (route mode)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Modals and the drawer own their keyboard handling (Escape closes them).
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;
      // Settings panel closes first on Escape, even while a slider is focused.
      if (e.key === 'Escape' && settingsOpenRef.current) {
        e.preventDefault();
        e.stopImmediatePropagation();
        closeRouteSettings(true);
        return;
      }
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'Escape') {
        if (routeModeRef.current) {
          e.preventDefault();
          e.stopImmediatePropagation();
          routeActions.current.exit(true);
        }
        return;
      }
      const k = e.key.toLowerCase();
      if (k === 'm') {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (routeModeRef.current) routeActions.current.exit(true);
        else routeActions.current.enter();
        return;
      }
      if (routeModeRef.current && k.length === 1 && 'xflrwasdqe'.includes(k)) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, []);

  // ---------------------------------------------------------------- size tracking
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const update = () => setSize({ w: host.clientWidth, h: host.clientHeight });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(host);
    return () => ro.disconnect();
  }, []);

  const wide = size.w >= WIDE_BP;
  const docked = size.w > 0 && size.w < DOCK_BP;

  // ---------------------------------------------------------------- which callouts are visible
  const shownIds = useMemo<PartId[]>(() => {
    if (!labels || size.w === 0 || routeMode) return [];
    if (docked) return selectedPart ? [selectedPart] : baseParts.slice(0, 2);
    if (selectedPart) return [selectedPart];
    if (!wide) {
      if (hoveredPart && !baseParts.includes(hoveredPart)) return [hoveredPart, ...baseParts].slice(0, 2);
      return baseParts;
    }
    const ids = [...baseParts];
    if (hoveredPart && !ids.includes(hoveredPart) && ids.length < 4) ids.push(hoveredPart);
    return ids;
  }, [labels, size.w, docked, wide, selectedPart, hoveredPart, baseParts, routeMode]);

  const shownKey = shownIds.join(',');
  const dotIds = useMemo<PartId[]>(() => {
    if (!labels || size.w === 0 || routeMode) return [];
    const set = new Set<PartId>();
    for (const id of shownIds) set.add(id);
    if (wide) {
      for (const id of baseParts) set.add(id);
      if (selectedPart) set.add(selectedPart);
    }
    return [...set];
  }, [labels, size.w, shownIds, baseParts, wide, selectedPart, routeMode]);
  const dotKey = dotIds.join(',');

  // ---------------------------------------------------------------- refs for per-frame layout
  const shownRef = useRef<PartId[]>(shownIds);
  shownRef.current = shownIds;
  const dotRef = useRef<PartId[]>(dotIds);
  dotRef.current = dotIds;

  const calloutEls = useRef<Partial<Record<PartId, HTMLButtonElement | null>>>({});
  const dotEls = useRef<Partial<Record<PartId, HTMLSpanElement | null>>>({});
  const leaderEls = useRef<Partial<Record<PartId, SVGPathElement | null>>>({});
  const svgRef = useRef<SVGSVGElement>(null);

  // ---------------------------------------------------------------- animation frame layout
  useEffect(() => {
    if (!ready) return;
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const scene = sceneRef.current;
      const overlay = overlayRef.current;
      if (!scene || !overlay) return;
      const sceneAny = scene as unknown as { getAnchors?: () => ScreenAnchor[] };
      if (typeof sceneAny.getAnchors !== 'function') return;
      const w = overlay.clientWidth;
      const h = overlay.clientHeight;
      if (w === 0 || h === 0) return;

      const anchors = scene.getAnchors();
      const map = new Map<PartId, ScreenAnchor>();
      for (const a of anchors) map.set(a.id, a);

      const svg = svgRef.current;
      if (svg) {
        svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
        svg.setAttribute('width', String(w));
        svg.setAttribute('height', String(h));
      }

      const activeShown = shownRef.current;
      for (const id of activeShown) {
        const el = calloutEls.current[id];
        if (!el) continue;
        el.style.transform = '';
      }

      // anchor dots
      for (const id of dotRef.current) {
        const dot = dotEls.current[id];
        if (!dot) continue;
        const a = map.get(id);
        const visible = !!a && a.onScreen && a.x > 2 && a.x < w - 2 && a.y > 2 && a.y < h - 2;
        dot.style.opacity = visible ? '1' : '0';
        if (a && visible) dot.style.transform = `translate3d(${a.x.toFixed(1)}px, ${a.y.toFixed(1)}px, 0)`;
      }

      // callouts + leader lines
      const isDock = w < DOCK_BP;
      if (isDock) {
        for (const id of activeShown) {
          const el = calloutEls.current[id];
          if (el) el.style.transform = '';
          const line = leaderEls.current[id];
          if (line) line.style.opacity = '0';
        }
        return;
      }

      // Measure fixed UI obstacles (status chips at top-left, view toolbar at bottom).
      const overlayRect = overlay.getBoundingClientRect();
      const obstacles: LayoutObstacle[] = [];
      const host = overlay.parentElement;
      if (host) {
        for (const sel of ['.stage-status', '.viewbar', '.stage-hint'] as const) {
          const node = host.querySelector(sel) as HTMLElement | null;
          if (!node) continue;
          const r = node.getBoundingClientRect();
          if (r.width < 2 || r.height < 2) continue;
          obstacles.push({
            left: r.left - overlayRect.left - CALLOUT_OBSTACLE_PAD,
            top: r.top - overlayRect.top - CALLOUT_OBSTACLE_PAD,
            right: r.right - overlayRect.left + CALLOUT_OBSTACLE_PAD,
            bottom: r.bottom - overlayRect.top + CALLOUT_OBSTACLE_PAD,
          });
        }
      }

      const minX = CALLOUT_MARGIN;
      const maxX = w - CALLOUT_MARGIN;
      const minY = CALLOUT_MARGIN;
      const maxY = h - CALLOUT_MARGIN;
      const fitBox = (b: CalloutBox) => {
        b.left = clamp(b.left, minX, maxX - b.w);
        b.top = clamp(b.top, minY, maxY - b.h);
        for (const o of obstacles) {
          const ox = Math.min(b.left + b.w, o.right) - Math.max(b.left, o.left);
          const oy = Math.min(b.top + b.h, o.bottom) - Math.max(b.top, o.top);
          if (ox <= 0 || oy <= 0) continue;
          // Prefer stepping vertically out of the way; fall back to horizontal.
          const up = b.top + b.h - o.top;
          const down = o.bottom - b.top;
          const canUp = b.top - up >= minY;
          const canDown = b.top + down + b.h <= maxY;
          let done = false;
          if (canUp && (!canDown || up <= down)) {
            b.top -= up;
            done = true;
          } else if (canDown) {
            b.top += down;
            done = true;
          }
          if (!done) {
            const leftPush = b.left + b.w - o.left;
            const rightPush = o.right - b.left;
            const canLeft = b.left - leftPush >= minX;
            const canRight = b.left + rightPush + b.w <= maxX;
            if (canLeft && (!canRight || leftPush <= rightPush)) b.left -= leftPush;
            else if (canRight) b.left += rightPush;
          }
        }
        b.left = clamp(b.left, minX, maxX - b.w);
        b.top = clamp(b.top, minY, maxY - b.h);
      };

      const boxes: CalloutBox[] = [];
      for (const id of activeShown) {
        const el = calloutEls.current[id];
        if (!el) continue;
        const cfg = PARTS[id].callout;
        const bw = el.offsetWidth;
        const bh = el.offsetHeight;
        let left = (cfg.x / 100) * w;
        let top = (cfg.y / 100) * h;
        // Right-column cards (leader leaves to the left) hug the right edge instead of overflowing.
        if (cfg.from === 'left') left = Math.min(left, w - bw - CALLOUT_MARGIN);
        // Left-column cards with leader leaving to the right keep a small inset.
        if (cfg.from === 'right' && cfg.x < 6) left = Math.max(left, CALLOUT_MARGIN + 2);
        const box: CalloutBox = { id, el, left, top, w: bw, h: bh };
        fitBox(box);
        boxes.push(box);
      }

      // Pairwise anti-overlap: nudge cards apart along the cheaper axis and re-fit.
      for (let pass = 0; pass < 14; pass++) {
        let moved = false;
        for (let i = 0; i < boxes.length; i++) {
          for (let j = i + 1; j < boxes.length; j++) {
            const a = boxes[i];
            const b = boxes[j];
            const ox = Math.min(a.left + a.w, b.left + b.w) - Math.max(a.left, b.left);
            const oy = Math.min(a.top + a.h, b.top + b.h) - Math.max(a.top, b.top);
            if (ox <= -CALLOUT_GAP || oy <= -CALLOUT_GAP) continue;
            const needX = ox + CALLOUT_GAP;
            const needY = oy + CALLOUT_GAP;
            if (needY <= needX) {
              const dir = a.top + a.h / 2 <= b.top + b.h / 2 ? -1 : 1;
              a.top += (dir * needY) / 2;
              b.top -= (dir * needY) / 2;
            } else {
              const dir = a.left + a.w / 2 <= b.left + b.w / 2 ? -1 : 1;
              a.left += (dir * needX) / 2;
              b.left -= (dir * needX) / 2;
            }
            moved = true;
          }
        }
        for (const b of boxes) fitBox(b);
        if (!moved) break;
      }

      for (const box of boxes) {
        const { id, el, left, top, w: cw, h: chh } = box;
        const cfg = PARTS[id].callout;
        const a = map.get(id);
        const line = leaderEls.current[id];
        el.style.transform = `translate3d(${Math.round(left)}px, ${Math.round(top)}px, 0)`;

        if (!line) continue;
        const visible =
          !!a && a.onScreen && a.x > 4 && a.x < w - 4 && a.y > 4 && a.y < h - 4 && labels;
        if (!visible || !a) {
          line.style.opacity = '0';
          continue;
        }
        let ex = 0;
        let ey = 0;
        let nx = 0;
        let ny = 0;
        if (cfg.from === 'top') {
          ex = clamp(a.x, left + 20, left + cw - 20);
          ey = top;
          nx = 0;
          ny = -1;
        } else if (cfg.from === 'bottom') {
          ex = clamp(a.x, left + 20, left + cw - 20);
          ey = top + chh;
          nx = 0;
          ny = 1;
        } else if (cfg.from === 'left') {
          ex = left;
          ey = clamp(a.y, top + 16, top + chh - 16);
          nx = -1;
          ny = 0;
        } else {
          ex = left + cw;
          ey = clamp(a.y, top + 16, top + chh - 16);
          nx = 1;
          ny = 0;
        }
        const dist = Math.hypot(a.x - ex, a.y - ey);
        if (dist < 14) {
          line.style.opacity = '0';
          continue;
        }
        const reach = Math.min(26, dist * 0.35);
        const cx = ex + nx * reach + (a.x - ex) * 0.22;
        const cy = ey + ny * reach + (a.y - ey) * 0.22;
        line.setAttribute('d', `M ${ex.toFixed(1)} ${ey.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${a.x.toFixed(1)} ${a.y.toFixed(1)}`);
        line.style.opacity = '1';
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ready, labels]);

  // ---------------------------------------------------------------- toolbar
  const exploded = explode > 0.85;
  const flowLabel = flow === 'power' ? t.flowPower : flow === 'signal' ? t.flowSignal : t.flowOff;
  const hoverPart = hoveredPart && hoveredPart !== selectedPart ? PARTS[hoveredPart] : null;

  return (
    <section className={`stage ${docked ? 'is-narrow' : ''} ${routeMode ? 'is-route' : ''}`} aria-label={t.scene3d}>
      <div className={`stage-frame ${routeMode ? 'is-route' : ''}`} aria-hidden="true">
        <span className="corner tl" />
        <span className="corner tr" />
        <span className="corner bl" />
        <span className="corner br" />
      </div>
      <div className={`stage-host ${routeMode ? 'is-route' : ''}`} ref={hostRef} role="img" aria-label={t.scene3d} />

      {failed && (
        <div className="stage-fail" role="alert">
          <Icon name="info" size={22} />
          <p>{t.noWebgl}</p>
        </div>
      )}

      {!ready && !failed && (
        <div className="stage-loading" aria-hidden="true">
          <span className="spinner" />
        </div>
      )}

      {/* status chips */}
      {!routeMode && !modelView && (
        <div className="stage-status">
          {flow !== 'off' && (
            <span className={`stage-chip flow-${flow}`}>
              <span className="pulse-dot" aria-hidden="true" />
              {flowLabel}
            </span>
          )}
        </div>
      )}

      {!routeMode && !modelView && hoverPart && !selectedPart && (
        <div className="hover-chip" role="status">
          <b>{hoverPart.text[lang].name}</b>
          <span>{t.hoverHint}</span>
        </div>
      )}

      {/* overlay: callouts, leaders, anchor dots */}
      <div className="overlay" ref={overlayRef} aria-hidden={!labels}>
        <svg className="leaders" ref={svgRef} aria-hidden="true">
          {shownIds.map((id) => {
            if (docked) return null;
            return (
              <path
                key={`${shownKey}-${id}`}
                ref={(el) => {
                  leaderEls.current[id] = el;
                }}
                className={`leader ${selectedPart === id ? 'is-selected' : ''}`}
                style={{ opacity: 0 }}
              />
            );
          })}
        </svg>

        {dotIds.map((id) => (
          <span
            key={`${dotKey}-${id}`}
            ref={(el) => {
              dotEls.current[id] = el;
            }}
            className={`anchor-dot ${selectedPart === id ? 'is-selected' : ''}`}
            style={{ ['--dot' as string]: PARTS[id].color, opacity: 0 }}
          />
        ))}

        {shownIds.map((id, index) => {
          const part = PARTS[id];
          const pt = part.text[lang];
          const isSel = selectedPart === id;
          const isHover = hoveredPart === id && !isSel;
          const cardW = docked ? undefined : Math.min(wide ? 166 : 148, part.callout.w, Math.round(size.w * 0.26));
          return (
            <button
              key={`${shownKey}-${id}`}
              type="button"
              ref={(el) => {
                calloutEls.current[id] = el;
              }}
              className={`callout ${isSel ? 'is-selected' : ''} ${isHover ? 'is-hover' : ''} ${docked ? 'is-dock' : ''}`}
              style={{ width: cardW, ['--part' as string]: part.color, ['--dock-offset' as string]: `${index * 58}px` }}
              tabIndex={modelView ? -1 : undefined}
              aria-disabled={modelView || undefined}
              onClick={() => {
                if (live.current.modelView) return;
                live.current.onHoverPart(null);
                live.current.onSelectPart(id);
              }}
              onPointerEnter={() => {
                if (!live.current.modelView) live.current.onHoverPart(id);
              }}
              onPointerLeave={() => {
                if (!live.current.modelView) live.current.onHoverPart(null);
              }}
              aria-label={`${pt.name}: ${pt.short}`}
            >
              <span className="callout-head">
                <span className="callout-icon" aria-hidden="true">
                  <Icon name={part.icon} size={14} />
                </span>
                <span className="callout-name">{pt.name}</span>
                {isSel && (
                  <span className="callout-go" aria-hidden="true">
                    <Icon name="arrowRight" size={13} />
                  </span>
                )}
              </span>
              <span className="callout-text">{pt.short}</span>
            </button>
          );
        })}
      </div>

      {/* quick edge tab: show / hide scene labels */}
      {!routeMode && !modelView && (
        <button
          type="button"
          className={`labels-tab ${labels ? 'is-on' : ''}`}
          aria-pressed={labels}
          aria-label={t.labelsTab}
          title={labels ? t.labelsHide : t.labelsShow}
          onClick={onToggleLabels}
        >
          <Icon name={labels ? 'eye' : 'eyeOff'} size={15} />
          <span className="labels-tab-text" aria-hidden="true">{t.labelsTab}</span>
        </button>
      )}

      {/* view toolbar */}
      {!routeMode && (
      <div className="viewbar" role="toolbar" aria-label={lang === 'ru' ? 'Управление видом' : 'View controls'}>
        <button type="button" className="vb-btn" title={t.viewLeft} aria-label={t.viewLeft} onClick={() => sceneRef.current?.rotateBy(-Math.PI / 12)}>
          <Icon name="rotateLeft" size={17} />
        </button>
        <button type="button" className="vb-btn" title={t.viewRight} aria-label={t.viewRight} onClick={() => sceneRef.current?.rotateBy(Math.PI / 12)}>
          <Icon name="rotateRight" size={17} />
        </button>
        <span className="vb-sep" aria-hidden="true" />
        <button type="button" className="vb-btn" title={t.viewOut} aria-label={t.viewOut} onClick={() => sceneRef.current?.zoomBy(1.16)}>
          <Icon name="minus" size={17} />
        </button>
        <button type="button" className="vb-btn" title={t.viewIn} aria-label={t.viewIn} onClick={() => sceneRef.current?.zoomBy(0.86)}>
          <Icon name="plus" size={17} />
        </button>
        <button
          type="button"
          className="vb-btn"
          title={t.viewReset}
          aria-label={t.viewReset}
          onClick={() => {
            sceneRef.current?.resetView(exploded);
            live.current.onHoverPart(null);
          }}
        >
          <Icon name="compass" size={17} />
        </button>
        <span className="vb-sep" aria-hidden="true" />
        <button
          type="button"
          className={`vb-btn vb-toggle ${exploded ? 'is-on' : ''}`}
          title={exploded ? t.btnCollapse : t.btnExplode}
          aria-label={t.viewExplode}
          aria-pressed={exploded}
          onClick={onToggleExplode}
        >
          <Icon name="explode" size={17} />
        </button>
        <button
          type="button"
          className={`vb-btn vb-toggle ${flow !== 'off' ? `is-on is-${flow}` : ''}`}
          title={t.viewFlow}
          aria-label={t.viewFlow}
          aria-pressed={flow !== 'off'}
          onClick={onCycleFlow}
        >
          <Icon name="flow" size={17} />
        </button>
        <button
          type="button"
          className={`vb-btn vb-toggle ${labels ? 'is-on' : ''}`}
          title={t.viewLabels}
          aria-label={t.viewLabels}
          aria-pressed={labels}
          onClick={onToggleLabels}
        >
          <Icon name="label" size={17} />
        </button>
        <span className="vb-sep" aria-hidden="true" />
        <button
          type="button"
          className="vb-btn vb-toggle vb-route"
          title={t.viewRoute}
          aria-label={t.viewRoute}
          aria-pressed={false}
          onClick={enterRoute}
        >
          <Icon name="route" size={17} />
        </button>
      </div>
      )}

      {/* route mode HUD + actions */}
      {routeMode && !routePlaying && (
        <div className="route-hud" role="group" aria-label={t.routeTitle}>
          <div className="route-hud-row">
            <span className="route-hud-title">{t.routeTitle}</span>
            <div className="route-hud-stats" aria-live="polite">
              <span className="route-stat">
                <span className="route-stat-label">{t.routeStatPoints}</span>
                <span className="route-stat-val">
                  {routePoints.length}
                  <small> / {ROUTE.maxPoints}</small>
                </span>
              </span>
              <span className="route-stat">
                <span className="route-stat-label">{t.routeStatDist}</span>
                <span className="route-stat-val">
                  {routeStats.dist}
                  <small> {t.routeUnitM}</small>
                </span>
              </span>
              <span className="route-stat">
                <span className="route-stat-label">{t.routeStatTime}</span>
                <span className="route-stat-val">
                  {routeStats.time}
                  <small> {t.routeUnitS}</small>
                </span>
              </span>
            </div>
          </div>
          <div className="route-hud-config" aria-label={t.routeSettings}>
            <span className="route-chip">
              <span className="route-chip-key">{t.routeSpeed}</span>
              <span className="route-chip-val">
                {routeSettings.speedMps} {t.routeUnitMps}
              </span>
            </span>
            <span className="route-chip is-amber">
              <span className="route-chip-key">{t.routeAltitude}</span>
              <span className="route-chip-val">
                {routeSettings.altitudeM} {t.routeUnitM}
              </span>
            </span>
          </div>
          <p className="route-hud-hint" title={t.routeNote}>
            {routePoints.length >= ROUTE.maxPoints ? t.routeFull : t.routeHint}
          </p>
        </div>
      )}

      {routeMode && routePlaying && (
        <div className="route-live" role="status">
          <span>{t.routeLive}</span>
          <span className="route-live-meta">
            {routeSettings.speedMps} {t.routeUnitMps} · {routeSettings.altitudeM} {t.routeUnitM}
          </span>
        </div>
      )}

      {routeMode && (
        <div className="route-bar" role="toolbar" aria-label={t.routeTitle}>
          <button
            type="button"
            className={`route-btn is-primary ${routePlaying ? 'is-stop' : ''}`}
            onClick={toggleRoutePlay}
            disabled={routePoints.length === 0 && !routePlaying}
            title={routePlaying ? t.routeStopAria : t.routePlayAria}
            aria-label={routePlaying ? t.routeStopAria : t.routePlayAria}
            aria-pressed={routePlaying}
          >
            <Icon name={routePlaying ? 'stop' : 'play'} size={14} />
            <span className="route-btn-label">{routePlaying ? t.routeStop : t.routePlay}</span>
          </button>
          <button
            type="button"
            className="route-btn"
            onClick={addRouteSlot}
            disabled={routePlaying || routePoints.length >= ROUTE.maxPoints}
            title={routePoints.length >= ROUTE.maxPoints ? t.routeFull : t.routeAddAria}
            aria-label={t.routeAddAria}
          >
            <Icon name="plus" size={15} />
            <span className="route-btn-label">{t.routeAdd}</span>
          </button>
          <button
            type="button"
            className="route-btn"
            onClick={clearRoutePoints}
            disabled={routePlaying || routePoints.length === 0}
            title={t.routeClearAria}
            aria-label={t.routeClearAria}
          >
            <Icon name="trash" size={14} />
            <span className="route-btn-label">{t.routeClear}</span>
          </button>
          <span className="route-bar-sep" aria-hidden="true" />
          <button
            type="button"
            id="route-settings-btn"
            ref={routeSettingsBtnRef}
            className={`route-btn route-btn-icon route-settings-btn ${settingsOpen ? 'is-active' : ''}`}
            onClick={() => {
              if (settingsOpen) closeRouteSettings(false);
              else setSettingsOpen(true);
            }}
            aria-expanded={settingsOpen}
            aria-controls="route-settings-panel"
            aria-label={t.routeSettings}
            title={t.routeSettings}
          >
            <Icon name="settings" size={15} />
          </button>
          <button
            type="button"
            className="route-btn is-exit"
            onClick={() => exitRoute(true)}
            title={t.routeExitAria}
            aria-label={t.routeExitAria}
          >
            <Icon name="close" size={14} />
            <span className="route-btn-label">{t.routeExit}</span>
          </button>
        </div>
      )}

      {routeMode && settingsOpen && (
        <div className="route-settings" id="route-settings-panel" role="group" aria-label={t.routeSettings}>
          <div className="route-settings-head">
            <span className="route-settings-title">
              <Icon name="settings" size={14} />
              {t.routeSettings}
            </span>
            <button
              type="button"
              className="route-settings-close"
              onClick={() => closeRouteSettings(true)}
              aria-label={t.close}
              title={t.close}
            >
              <Icon name="close" size={13} />
            </button>
          </div>

          <div className="route-field">
            <div className="route-field-head">
              <label htmlFor="route-set-speed">{t.routeSpeed}</label>
              <output className="route-field-val" htmlFor="route-set-speed">
                {routeSettings.speedMps} {t.routeUnitMps}
              </output>
            </div>
            <input
              id="route-set-speed"
              className="route-range"
              type="range"
              min={ROUTE_LIMITS.speedMps.min}
              max={ROUTE_LIMITS.speedMps.max}
              step={ROUTE_LIMITS.speedMps.step}
              value={routeSettings.speedMps}
              aria-valuetext={`${routeSettings.speedMps} ${t.routeUnitMps}`}
              onChange={(e) => updateRouteSettings({ speedMps: Number(e.target.value) })}
            />
          </div>

          <div className="route-field">
            <div className="route-field-head">
              <label htmlFor="route-set-altitude">{t.routeAltitude}</label>
              <output className="route-field-val" htmlFor="route-set-altitude">
                {routeSettings.altitudeM} {t.routeUnitM}
              </output>
            </div>
            <input
              id="route-set-altitude"
              className="route-range"
              type="range"
              min={ROUTE_LIMITS.altitudeM.min}
              max={ROUTE_LIMITS.altitudeM.max}
              step={ROUTE_LIMITS.altitudeM.step}
              value={routeSettings.altitudeM}
              aria-valuetext={`${routeSettings.altitudeM} ${t.routeUnitM}`}
              onChange={(e) => updateRouteSettings({ altitudeM: Number(e.target.value) })}
            />
          </div>

          <div className="route-field">
            <div className="route-field-head">
              <label htmlFor="route-set-smoothing">{t.routeSmoothing}</label>
              <output className="route-field-val" htmlFor="route-set-smoothing">
                {Math.round(routeSettings.smoothing * 100)}%
              </output>
            </div>
            <input
              id="route-set-smoothing"
              className="route-range"
              type="range"
              min={ROUTE_LIMITS.smoothing.min}
              max={ROUTE_LIMITS.smoothing.max}
              step={ROUTE_LIMITS.smoothing.step}
              value={routeSettings.smoothing}
              aria-valuetext={`${Math.round(routeSettings.smoothing * 100)}%`}
              aria-describedby="route-set-smoothing-scale"
              onChange={(e) => updateRouteSettings({ smoothing: Number(e.target.value) })}
            />
            <div className="route-range-scale" id="route-set-smoothing-scale" aria-hidden="true">
              <span>{t.routeSmoothingSnappy}</span>
              <span>{t.routeSmoothingSmooth}</span>
            </div>
          </div>

          <p className="route-settings-note">{t.routeSettingsNote}</p>
        </div>
      )}

      {!routeMode && !modelView && <div className="stage-hint mono">{t.viewHint}</div>}
    </section>
  );
}
