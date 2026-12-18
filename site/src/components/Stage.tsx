import { useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import { PARTS } from '../data/parts';
import type { Chapter, FlowMode, Lang, PartId } from '../data/types';
import { UI } from '../data/ui';
import { DroneScene, type CameraPose, type ScreenAnchor } from '../three/DroneScene';
import { Icon } from './Icon';

export interface StageHandle {
  setCamera(pose: CameraPose, animate?: boolean): void;
  resetView(exploded: boolean): void;
  rotateBy(a: number): void;
  zoomBy(f: number): void;
  panBy(dx: number, dz: number): void;
}

interface Props {
  lang: Lang;
  chapter: Chapter;
  selectedPart: PartId | null;
  hoveredPart: PartId | null;
  explode: number;
  flow: FlowMode;
  labels: boolean;
  reduceMotion: boolean;
  armed: boolean;
  throttle: number;
  handleRef: RefObject<StageHandle | null>;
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
    armed,
    throttle,
    handleRef,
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

  const live = useRef(props);
  live.current = props;
  const readyRef = useRef(false);
  readyRef.current = ready;

  const baseParts = useMemo(() => chapterSceneParts(chapter), [chapter]);
  const baseKey = baseParts.join(',');

  // ---------------------------------------------------------------- scene lifecycle
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let scene: DroneScene;
    try {
      scene = new DroneScene(host, {
        onSelect: (id) => live.current.onSelectPart(id),
        onHover: (id) => live.current.onHoverPart(id),
      });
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
    scene.setSim(cur.armed, cur.throttle);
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
    if (ready) sceneRef.current?.setSim(armed, throttle);
  }, [armed, throttle, ready]);

  useEffect(() => {
    if (ready) sceneRef.current?.setReducedMotion(reduceMotion);
  }, [reduceMotion, ready]);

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
    if (!labels || size.w === 0) return [];
    if (docked) return selectedPart ? [selectedPart] : [];
    if (selectedPart) return [selectedPart];
    if (!wide) {
      if (hoveredPart && !baseParts.includes(hoveredPart)) return [hoveredPart, ...baseParts].slice(0, 2);
      return baseParts.slice(0, 2);
    }
    const ids = [...baseParts];
    if (hoveredPart && !ids.includes(hoveredPart) && ids.length < 4) ids.push(hoveredPart);
    return ids;
  }, [labels, size.w, docked, wide, selectedPart, hoveredPart, baseParts]);

  const shownKey = shownIds.join(',');
  const dotIds = useMemo<PartId[]>(() => {
    if (!labels || size.w === 0) return [];
    const set = new Set<PartId>();
    for (const id of shownIds) set.add(id);
    if (wide) {
      for (const id of baseParts) set.add(id);
      if (selectedPart) set.add(selectedPart);
    }
    return [...set];
  }, [labels, size.w, shownIds, baseParts, wide, selectedPart]);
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
      for (const id of activeShown) {
        const el = calloutEls.current[id];
        const line = leaderEls.current[id];
        const cfg = PARTS[id].callout;
        const a = map.get(id);
        if (!el) continue;
        if (isDock) {
          if (line) line.style.opacity = '0';
          continue;
        }
        const cw = el.offsetWidth;
        const chh = el.offsetHeight;
        let left = (cfg.x / 100) * w;
        let top = (cfg.y / 100) * h;
        // Right-column cards (leader leaves to the left) hug the right edge instead of overflowing.
        if (cfg.from === 'left') left = Math.min(left, w - cw - 12);
        // Left-column cards with leader leaving to the right keep a small inset.
        if (cfg.from === 'right' && cfg.x < 6) left = Math.max(left, 10);
        left = clamp(left, 10, w - cw - 10);
        // Avoid covering the view toolbar at the bottom centre of the stage.
        const maxTop = h - chh - 10;
        top = clamp(top, 10, maxTop);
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
    <section className={`stage ${docked ? 'is-narrow' : ''}`} aria-label={t.scene3d}>
      <div className="stage-frame" aria-hidden="true">
        <span className="corner tl" />
        <span className="corner tr" />
        <span className="corner bl" />
        <span className="corner br" />
      </div>
      <div className="stage-host" ref={hostRef} role="img" aria-label={t.scene3d} />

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
      <div className="stage-status">
        {flow !== 'off' && (
          <span className={`stage-chip flow-${flow}`}>
            <span className="pulse-dot" aria-hidden="true" />
            {flowLabel}
          </span>
        )}
        {explode > 0.05 && (
          <span className="stage-chip chip-explode">
            <Icon name="explode" size={13} />
            {t.explodeLabel}
          </span>
        )}
      </div>

      {hoverPart && !selectedPart && (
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

        {shownIds.map((id) => {
          const part = PARTS[id];
          const pt = part.text[lang];
          const isSel = selectedPart === id;
          const isHover = hoveredPart === id && !isSel;
          const cardW = docked ? undefined : wide ? part.callout.w : Math.min(164, Math.round(size.w * 0.27));
          return (
            <button
              key={`${shownKey}-${id}`}
              type="button"
              ref={(el) => {
                calloutEls.current[id] = el;
              }}
              className={`callout ${isSel ? 'is-selected' : ''} ${isHover ? 'is-hover' : ''} ${docked ? 'is-dock' : ''}`}
              style={{ width: cardW, ['--part' as string]: part.color }}
              onClick={() => {
                live.current.onHoverPart(null);
                live.current.onSelectPart(id);
              }}
              onPointerEnter={() => live.current.onHoverPart(id)}
              onPointerLeave={() => live.current.onHoverPart(null)}
              aria-label={`${pt.name} — ${pt.short}`}
            >
              <span className="callout-head">
                <span className="callout-icon" aria-hidden="true">
                  <Icon name={part.icon} size={17} />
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

      {/* view toolbar */}
      <div className="viewbar" role="toolbar" aria-label={lang === 'ru' ? 'Управление видом' : 'Controles de vista'}>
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
      </div>

      <div className="stage-hint mono">{t.viewHint}</div>
    </section>
  );
}
