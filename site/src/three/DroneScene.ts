import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { PART_ORDER, PARTS } from '../data/parts';
import type { FlowMode, PartId } from '../data/types';
import {
  SIM_DEFAULTS,
  cgMode,
  computeTelemetry,
  createFlightState,
  stepFlight,
  type FlightState,
  type SimConfig,
  type Telemetry,
} from '../sim/model';
import { buildDrone, type DroneModel } from './buildDrone';
import {
  ROUTE,
  ROUTE_DEFAULTS,
  ROUTE_LIMITS,
  RouteLayer,
  clampRoutePoint,
  clampRouteSettings,
  type RoutePoint,
  type RouteSettings,
} from './routeLayer';
import { glowTexture, ringTexture, softShadowTexture, workbenchMatTexture } from './textures';

export interface SceneCallbacks {
  onHover?: (id: PartId | null) => void;
  onSelect?: (id: PartId | null) => void;
  onRoutePoint?: (p: RoutePoint) => void;
  onRouteDone?: () => void;
}

export interface ScreenAnchor {
  id: PartId;
  x: number;
  y: number;
  onScreen: boolean;
}

export interface CameraPose {
  pos: [number, number, number];
  target: [number, number, number];
}

const UP = new THREE.Vector3(0, 1, 0);
export const FREE_POSE: CameraPose = { pos: [4.3, 3.3, 4.9], target: [0, 0.42, 0] };
export const EXPLODED_POSE: CameraPose = { pos: [5.5, 4.5, 6.1], target: [0, 0.98, 0] };
const EASE = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const HL_SELECT = new THREE.Color(0xf0a53a);
const HL_HOVER = new THREE.Color(0xdf9a45);

interface FlowLine {
  line: THREE.Line;
  mat: THREE.LineBasicMaterial;
  a: (out: THREE.Vector3) => THREE.Vector3;
  b: (out: THREE.Vector3) => THREE.Vector3;
  arc: number;
  bend: number;
  sprites: THREE.Sprite[];
  phase: number;
}

export class DroneScene {
  readonly ok = true;
  private container: HTMLElement;
  private cb: SceneCallbacks;
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;
  private controls: OrbitControls;
  private lastFrame = 0;
  private raf = 0;
  private model: DroneModel;
  private time = 0;
  private reducedMotion = false;

  private selected: PartId | null = null;
  private hovered: PartId | null = null;
  private chapterParts: Set<PartId> = new Set();

  // Selection micro-animation (scale pop around each part's anchor) and
  // damped highlight levels so hover/selection never snap.
  private hl: Record<PartId, number> = {} as Record<PartId, number>;
  private hlSel: Record<PartId, number> = {} as Record<PartId, number>;
  private popActive: Record<PartId, boolean> = {} as Record<PartId, boolean>;
  private popT: Record<PartId, number> = {} as Record<PartId, number>;
  private popScale: Record<PartId, number> = {} as Record<PartId, number>;
  private popPivot: Record<PartId, THREE.Vector3> = {} as Record<PartId, THREE.Vector3>;
  private popBase = new Map<THREE.Object3D, { base: THREE.Vector3; dir: THREE.Vector3; dist: number }>();
  private workbenchMat!: THREE.Mesh;

  private explodeTarget = 0;
  private explodeValue = 0;
  private flowMode: FlowMode = 'off';

  private simConfig: SimConfig = { ...SIM_DEFAULTS };
  private simTele: Telemetry = computeTelemetry(SIM_DEFAULTS);
  private flight: FlightState = createFlightState();
  private tiltGroup!: THREE.Group;
  private liftY = 0;
  private spinAngle = 0;
  private spinSpeed = 0;

  private tween: {
    p0: THREE.Vector3;
    p1: THREE.Vector3;
    t0: THREE.Vector3;
    t1: THREE.Vector3;
    start: number;
    dur: number;
  } | null = null;

  private rings: Record<PartId, { ring: THREE.Sprite; glow: THREE.Sprite }>;
  private flowGroup = new THREE.Group();
  private flowSets: Record<'power' | 'signal', { group: THREE.Group; items: FlowLine[] }>;
  private blobShadow: THREE.Mesh;
  private flowColor: Record<'power' | 'signal', THREE.Color>;

  // Route mode (top-down waypoint navigation)
  private routeMode = false;
  private routePlaying = false;
  private routePoints: RoutePoint[] = [];
  private routeSettings: RouteSettings = { ...ROUTE_DEFAULTS };
  private routeLayer!: RouteLayer;
  private routeSegs: { ax: number; az: number; bx: number; bz: number; len: number }[] = [];
  private routeLen = 0;
  private routeElapsed = 0;
  private routeDuration = 1;
  private routeHeading = 0;
  private routeBank = 0;
  private routeDoneTimer = 0;
  private groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  private routeHit = new THREE.Vector3();

  private pointer = new THREE.Vector2(-10, -10);
  private pointerInside = false;
  private pointerDown: { x: number; y: number; t: number } | null = null;
  private dragging = false;
  private raycaster = new THREE.Raycaster();
  private tmp = new THREE.Vector3();
  private tmpB = new THREE.Vector3();
  private tmpC = new THREE.Vector3();

  private ro: ResizeObserver;

  constructor(container: HTMLElement, cb: SceneCallbacks = {}) {
    this.container = container;
    this.cb = cb;

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    this.renderer.domElement.style.touchAction = 'none';
    this.renderer.domElement.setAttribute('aria-label', 'Интерактивная 3D-модель квадрокоптера');
    container.appendChild(this.renderer.domElement);

    const w = Math.max(container.clientWidth, 1);
    const h = Math.max(container.clientHeight, 1);
    this.camera = new THREE.PerspectiveCamera(32, w / h, 0.1, 100);
    this.camera.position.set(...FREE_POSE.pos);

    // Environment for nice metallic reflections
    try {
      const pmrem = new THREE.PMREMGenerator(this.renderer);
      const envScene = new RoomEnvironment();
      const envTex = pmrem.fromScene(envScene, 0.04).texture;
      this.scene.environment = envTex;
      this.scene.environmentIntensity = 0.85;
      pmrem.dispose();
    } catch {
      /* environment is optional */
    }

    // Lights: warm studio key, cool fill and teal/amber rims to pick out
    // carbon weave, machined metal and anodized accents on dark materials.
    const hemi = new THREE.HemisphereLight(0xffeed4, 0x2f2820, 0.55);
    this.scene.add(hemi);

    const key = new THREE.DirectionalLight(0xfff0d6, 2.8);
    key.position.set(4.2, 8.5, 5.2);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.left = -4;
    key.shadow.camera.right = 4;
    key.shadow.camera.top = 4.5;
    key.shadow.camera.bottom = -3.5;
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 22;
    key.shadow.bias = -0.0004;
    key.shadow.normalBias = 0.022;
    key.shadow.radius = 3.5;
    this.scene.add(key);
    this.scene.add(key.target);

    const fill = new THREE.DirectionalLight(0x9cc0de, 0.68);
    fill.position.set(-5, 3.8, -2.6);
    this.scene.add(fill);

    const rim = new THREE.DirectionalLight(0x2bb8b3, 0.85);
    rim.position.set(-2.6, 2.9, -6);
    this.scene.add(rim);

    const rimAmber = new THREE.DirectionalLight(0xffb14d, 0.5);
    rimAmber.position.set(4.4, 1.6, -5.2);
    this.scene.add(rimAmber);

    // Model. The lift group is re-parented under a tilt pivot at the craft's
    // centre so pitch/roll (CG failures, banking) rotate around the body.
    this.model = buildDrone();
    this.scene.add(this.model.root);
    this.tiltGroup = new THREE.Group();
    this.tiltGroup.position.set(0, 0.36, 0);
    this.model.root.add(this.tiltGroup);
    this.model.lift.position.set(0, -0.36, 0);
    this.tiltGroup.add(this.model.lift);

    // Per-part pivot (in lift space) and baseline positions for the selection pop.
    const entryByObj = new Map(this.model.explode.map((e) => [e.obj, e] as const));
    for (const id of PART_ORDER) {
      this.hl[id] = 0;
      this.hlSel[id] = 0;
      this.popActive[id] = false;
      this.popT[id] = 0;
      this.popScale[id] = 1;
      const anchor = this.model.parts[id].anchor;
      const piv = anchor.position.clone();
      if (anchor.parent) {
        anchor.parent.updateMatrix();
        piv.applyMatrix4(anchor.parent.matrix);
      }
      this.popPivot[id] = piv;
      for (const obj of this.model.parts[id].objects) {
        const en = entryByObj.get(obj);
        this.popBase.set(
          obj,
          en
            ? { base: en.base, dir: en.dir, dist: en.dist }
            : { base: obj.position.clone(), dir: new THREE.Vector3(), dist: 0 },
        );
      }
    }

    // Ground: shadow catcher, soft workbench mat + blurry contact blob
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(16, 16),
      new THREE.ShadowMaterial({ opacity: 0.2, color: 0x1b120a }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    ground.position.y = 0;
    this.scene.add(ground);

    this.workbenchMat = new THREE.Mesh(
      new THREE.PlaneGeometry(6.6, 6.6),
      new THREE.MeshBasicMaterial({
        map: workbenchMatTexture(),
        transparent: true,
        opacity: 0.92,
        depthWrite: false,
      }),
    );
    this.workbenchMat.rotation.x = -Math.PI / 2;
    this.workbenchMat.position.y = 0.0015;
    this.workbenchMat.renderOrder = -3;
    this.scene.add(this.workbenchMat);

    this.blobShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(4.6, 4.6),
      new THREE.MeshBasicMaterial({
        map: softShadowTexture(),
        transparent: true,
        opacity: 0.82,
        depthWrite: false,
      }),
    );
    this.blobShadow.rotation.x = -Math.PI / 2;
    this.blobShadow.position.y = 0.004;
    this.blobShadow.renderOrder = -2;
    this.scene.add(this.blobShadow);

    // Route-mode overlay (top-down grid, waypoints, planned path)
    this.routeLayer = new RouteLayer();
    this.scene.add(this.routeLayer.group);

    // Controls
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.target.set(...FREE_POSE.target);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.085;
    this.controls.rotateSpeed = 0.72;
    this.controls.zoomSpeed = 0.85;
    this.controls.panSpeed = 0.75;
    this.controls.screenSpacePanning = false;
    this.controls.minDistance = 2.4;
    this.controls.maxDistance = 15;
    this.controls.minPolarAngle = 0.12;
    this.controls.maxPolarAngle = 1.52;
    this.controls.update();

    // Anchors rings & glows
    const tealRing = ringTexture('#1aa3a1');
    const amberRing = ringTexture('#f0a53a');
    const tealGlow = glowTexture('rgba(26,163,161,0.9)');
    const amberGlow = glowTexture('rgba(240,165,58,0.95)');
    this.rings = {} as Record<PartId, { ring: THREE.Sprite; glow: THREE.Sprite }>;
    for (const id of PART_ORDER) {
      const anchor = this.model.parts[id].anchor;
      const ringMat = new THREE.SpriteMaterial({
        map: tealRing,
        transparent: true,
        opacity: 0,
        depthTest: false,
        depthWrite: false,
      });
      const glowMat = new THREE.SpriteMaterial({
        map: tealGlow,
        transparent: true,
        opacity: 0,
        depthTest: false,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const ring = new THREE.Sprite(ringMat);
      const glow = new THREE.Sprite(glowMat);
      ring.renderOrder = 20;
      glow.renderOrder = 19;
      ring.scale.setScalar(0.34);
      glow.scale.setScalar(0.5);
      anchor.add(ring, glow);
      this.rings[id] = { ring, glow };
    }
    // cache textures for switching colors on selected
    this.tealRingTex = tealRing;
    this.amberRingTex = amberRing;
    this.tealGlowTex = tealGlow;
    this.amberGlowTex = amberGlow;

    // Flows
    this.flowColor = {
      power: new THREE.Color(0xf0a53a),
      signal: new THREE.Color(0x1aa3a1),
    };
    this.flowGroup.renderOrder = 15;
    this.scene.add(this.flowGroup);
    this.flowSets = {
      power: this.buildFlowSet('power', amberGlow),
      signal: this.buildFlowSet('signal', tealGlow),
    };

    // Events
    const dom = this.renderer.domElement;
    dom.addEventListener('pointerdown', this.onPointerDown);
    dom.addEventListener('pointerup', this.onPointerUp);
    dom.addEventListener('pointermove', this.onPointerMove);
    dom.addEventListener('pointerleave', this.onPointerLeave);
    dom.addEventListener('wheel', this.onWheel, { passive: true });
    window.addEventListener('keydown', this.onKeyDown);

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(container);
    this.resize();

    this.animate();
  }

  private tealRingTex: THREE.Texture;
  private amberRingTex: THREE.Texture;
  private tealGlowTex: THREE.Texture;
  private amberGlowTex: THREE.Texture;

  // ------------------------------------------------------------------ public API
  setSelected(id: PartId | null) {
    if (this.selected === id) return;
    if (this.selected) this.popActive[this.selected] = false;
    this.selected = id;
    if (id) {
      if (this.reducedMotion) {
        this.popActive[id] = false;
        this.popScale[id] = 1;
      } else {
        this.popActive[id] = true;
        this.popT[id] = 0;
      }
    }
  }

  setHovered(id: PartId | null) {
    this.hovered = id;
  }

  setChapterParts(ids: PartId[]) {
    this.chapterParts = new Set(ids);
  }

  setExplode(factor: number) {
    this.explodeTarget = THREE.MathUtils.clamp(factor, 0, 1);
    if (this.reducedMotion) this.explodeValue = this.explodeTarget;
  }

  setFlow(mode: FlowMode) {
    this.flowMode = mode;
  }

  setSimConfig(config: SimConfig) {
    this.simConfig = { ...config };
    this.simTele = computeTelemetry(this.simConfig);
  }

  setReducedMotion(v: boolean) {
    this.reducedMotion = v;
    if (v) {
      for (const id of PART_ORDER) {
        this.popActive[id] = false;
        this.popScale[id] = 1;
      }
    }
  }

  setCamera(pose: CameraPose, animate = true) {
    if (this.reducedMotion || !animate) {
      this.tween = null;
      this.camera.position.set(...pose.pos);
      this.controls.target.set(...pose.target);
      this.controls.update();
      return;
    }
    this.tween = {
      p0: this.camera.position.clone(),
      p1: new THREE.Vector3(...pose.pos),
      t0: this.controls.target.clone(),
      t1: new THREE.Vector3(...pose.target),
      start: this.time,
      dur: 0.95,
    };
  }

  resetView(exploded = false) {
    this.setCamera(exploded ? EXPLODED_POSE : FREE_POSE, true);
  }

  rotateBy(angle: number) {
    this.cancelTween();
    const offset = this.camera.position.clone().sub(this.controls.target);
    offset.applyAxisAngle(UP, angle);
    this.camera.position.copy(this.controls.target).add(offset);
    this.controls.update();
  }

  zoomBy(factor: number) {
    this.cancelTween();
    const offset = this.camera.position.clone().sub(this.controls.target);
    const dist = THREE.MathUtils.clamp(offset.length() * factor, this.controls.minDistance, this.controls.maxDistance);
    offset.setLength(dist);
    this.camera.position.copy(this.controls.target).add(offset);
    this.controls.update();
  }

  panBy(dx: number, dz: number) {
    this.cancelTween();
    const forward = this.controls.target.clone().sub(this.camera.position);
    forward.y = 0;
    if (forward.lengthSq() < 1e-6) forward.set(0, 0, -1);
    forward.normalize();
    const right = new THREE.Vector3().crossVectors(forward, UP).normalize();
    const dist = this.camera.position.distanceTo(this.controls.target);
    const step = dist * 0.055;
    const move = new THREE.Vector3().addScaledVector(right, dx * step).addScaledVector(forward, dz * step);
    this.camera.position.add(move);
    this.controls.target.add(move);
    this.controls.update();
  }

  getAnchors(): ScreenAnchor[] {
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    const out: ScreenAnchor[] = [];
    for (const id of PART_ORDER) {
      this.model.parts[id].anchor.getWorldPosition(this.tmp);
      this.tmp.project(this.camera);
      out.push({
        id,
        x: (this.tmp.x * 0.5 + 0.5) * w,
        y: (-this.tmp.y * 0.5 + 0.5) * h,
        onScreen: this.tmp.z < 1 && this.tmp.x > -1.05 && this.tmp.x < 1.05 && this.tmp.y > -1.05 && this.tmp.y < 1.05,
      });
    }
    return out;
  }

  getFlowMode() {
    return this.flowMode;
  }

  // ------------------------------------------------------------------ route mode
  getCameraPose(): CameraPose {
    const p = this.camera.position;
    const t = this.controls.target;
    return { pos: [p.x, p.y, p.z], target: [t.x, t.y, t.z] };
  }

  /**
   * Apply route flight settings live (values are clamped). Speed changes during
   * a flight rescale the duration while preserving progress (elapsed/duration).
   */
  setRouteSettings(settings: Partial<RouteSettings>) {
    const prev = this.routeSettings;
    const next = clampRouteSettings({ ...prev, ...settings });
    this.routeSettings = next;
    if (this.routePlaying && next.speedMps !== prev.speedMps && this.routeDuration > 0) {
      const k = Math.min(1, Math.max(0, this.routeElapsed / this.routeDuration));
      this.routeDuration = Math.max(0.35, (this.routeLen * ROUTE.metersPerUnit) / next.speedMps);
      this.routeElapsed = k * this.routeDuration;
    }
  }

  getRouteSettings(): RouteSettings {
    return { ...this.routeSettings };
  }

  /** Altitude in scene units for the current setting (20 m ≈ 0.80, old hover was 0.70). */
  private routeAltitudeY(): number {
    return 0.36 + 0.08 + this.routeSettings.altitudeM * 0.018;
  }

  setRouteMode(on: boolean) {
    if (this.routeMode === on) {
      this.routeLayer.setVisible(on);
      return;
    }
    this.routeMode = on;
    this.routeLayer.setVisible(on);
    this.workbenchMat.visible = !on;
    if (on) {
      this.cancelTween();
      if (this.selected) this.popActive[this.selected] = false;
      this.selected = null;
      this.hovered = null;
      this.routePlaying = false;
      this.routeElapsed = 0;
      this.routeHeading = 0;
      this.routeBank = 0;
      this.controls.enableRotate = false;
      this.controls.enablePan = true;
      this.controls.minDistance = 3.2;
      this.controls.maxDistance = 30;
      this.routeLayer.setWaypoints(this.routePoints);
      this.fitRouteView(true);
      // Lift to the configured altitude immediately so the first frame matches.
      this.tiltGroup.position.set(0, this.routeAltitudeY(), 0);
      this.tiltGroup.rotation.set(0, 0, 0);
      this.renderer.domElement.style.cursor = 'crosshair';
    } else {
      this.stopRoute();
      this.controls.enableRotate = true;
      this.controls.enablePan = true;
      this.controls.minDistance = 2.4;
      this.controls.maxDistance = 15;
      this.model.root.position.set(0, 0, 0);
      this.model.root.rotation.set(0, 0, 0);
      this.model.root.scale.setScalar(1);
      this.tiltGroup.position.set(0, 0.36, 0);
      this.tiltGroup.rotation.set(0, 0, 0);
      this.blobShadow.position.set(0, 0.004, 0);
      this.routeHeading = 0;
      this.routeBank = 0;
      this.renderer.domElement.style.cursor = 'grab';
    }
  }

  setRouteWaypoints(points: RoutePoint[]) {
    const clean = points.slice(0, ROUTE.maxPoints).map((p) => clampRoutePoint({ x: p.x, z: p.z }));
    this.routePoints = clean;
    this.routeLayer.setWaypoints(clean);
    this.rebuildRouteSegs();
  }

  private rebuildRouteSegs() {
    const pts = [{ x: 0, z: 0 }, ...this.routePoints, { x: 0, z: 0 }];
    this.routeSegs = [];
    this.routeLen = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const len = Math.hypot(b.x - a.x, b.z - a.z);
      if (len < 1e-4) continue;
      this.routeSegs.push({ ax: a.x, az: a.z, bx: b.x, bz: b.z, len });
      this.routeLen += len;
    }
  }

  playRoute() {
    if (!this.routeMode || this.routeSegs.length === 0) return;
    if (this.routeDoneTimer) {
      window.clearTimeout(this.routeDoneTimer);
      this.routeDoneTimer = 0;
    }
    if (this.reducedMotion) {
      // No long animation: finish immediately and report asynchronously.
      this.routePlaying = false;
      this.routeElapsed = 0;
      this.routeDoneTimer = window.setTimeout(() => {
        this.routeDoneTimer = 0;
        if (this.routeMode) this.cb.onRouteDone?.();
      }, 60);
      return;
    }
    this.routeElapsed = 0;
    this.routeDuration = Math.max(0.35, (this.routeLen * ROUTE.metersPerUnit) / this.routeSettings.speedMps);
    const first = this.routeSegs[0];
    this.routeHeading = Math.atan2(first.bx - first.ax, first.bz - first.az);
    this.routeBank = 0;
    this.routePlaying = true;
  }

  stopRoute() {
    this.routePlaying = false;
    this.routeElapsed = 0;
    if (this.routeDoneTimer) {
      window.clearTimeout(this.routeDoneTimer);
      this.routeDoneTimer = 0;
    }
  }

  fitRouteView(animate = true) {
    if (!this.routeMode) return;
    const w = Math.max(this.container.clientWidth, 1);
    const h = Math.max(this.container.clientHeight, 1);
    const aspect = w / h;
    const tanV = Math.tan(THREE.MathUtils.degToRad(this.camera.fov) / 2);
    const tanH = tanV * aspect;
    const tilt = 0.12;
    // Playable grid plus breathing room (callouts are hidden in route mode).
    const halfW = ROUTE.planeW / 2 + 0.35;
    const halfH = ROUTE.planeH / 2 + 0.5;
    let dist = Math.max(halfH / (tanV * Math.cos(tilt)), halfW / tanH);
    // The near edge of the tilted plane sits closer to the camera.
    dist *= 1.08;
    dist = THREE.MathUtils.clamp(dist, 5, 28);
    this.setCamera(
      {
        pos: [0, dist * Math.cos(tilt), dist * Math.sin(tilt)],
        target: [0, 0.04, 0],
      },
      animate,
    );
  }

  private clampRouteControls() {
    const t = this.controls.target;
    const cx = THREE.MathUtils.clamp(t.x, -ROUTE.xMax, ROUTE.xMax);
    const cz = THREE.MathUtils.clamp(t.z, -ROUTE.zMax, ROUTE.zMax);
    const dx = cx - t.x;
    const dz = cz - t.z;
    if (dx !== 0 || dz !== 0) {
      t.x = cx;
      t.z = cz;
      this.camera.position.x += dx;
      this.camera.position.z += dz;
    }
    if (this.camera.position.y < 2.2) {
      const dy = 2.2 - this.camera.position.y;
      this.camera.position.y += dy;
      t.y += dy;
    }
  }

  private applyRoute(dt: number) {
    const root = this.model.root;
    // Smoothing drives real turn response: 0 = snappy heading + quick bank,
    // 1 = gradual heading + gentler bank. Changes apply on the next frame.
    const smooth = THREE.MathUtils.clamp(this.routeSettings.smoothing, 0, 1);
    const headingRate = THREE.MathUtils.lerp(18, 4, smooth);
    const bankGain = THREE.MathUtils.lerp(1.2, 0.55, smooth);
    const bankRate = THREE.MathUtils.lerp(11, 4.5, smooth);
    let moving = false;
    if (this.routePlaying && this.routeSegs.length > 0) {
      this.routeElapsed += dt;
      const k = Math.min(1, this.routeElapsed / this.routeDuration);
      let d = k * this.routeLen;
      let seg = this.routeSegs[this.routeSegs.length - 1];
      for (const s of this.routeSegs) {
        if (d <= s.len) {
          seg = s;
          break;
        }
        d -= s.len;
      }
      const t = seg.len > 1e-5 ? Math.min(1, Math.max(0, d / seg.len)) : 1;
      root.position.x = seg.ax + (seg.bx - seg.ax) * t;
      root.position.z = seg.az + (seg.bz - seg.az) * t;
      const targetHeading = Math.atan2(seg.bx - seg.ax, seg.bz - seg.az);
      let dh = targetHeading - this.routeHeading;
      while (dh > Math.PI) dh -= Math.PI * 2;
      while (dh < -Math.PI) dh += Math.PI * 2;
      if (dt > 1e-4) {
        const wantBank = THREE.MathUtils.clamp(-(dh / dt) * 0.045 * bankGain, -0.34, 0.34);
        this.routeBank = THREE.MathUtils.damp(this.routeBank, wantBank, bankRate, dt);
      }
      this.routeHeading += dh * (1 - Math.exp(-headingRate * dt));
      moving = k < 1;
      if (k >= 1) {
        this.routePlaying = false;
        this.routeElapsed = 0;
        root.position.x = 0;
        root.position.z = 0;
        this.routeBank = 0;
        if (this.routeDoneTimer) window.clearTimeout(this.routeDoneTimer);
        this.routeDoneTimer = window.setTimeout(() => {
          this.routeDoneTimer = 0;
          if (this.routeMode) this.cb.onRouteDone?.();
        }, 0);
      }
    } else {
      // Idle in route mode (stopped or finished): glide back to the origin pad.
      // Return damping follows smoothing as well (snappy vs lazy).
      const moveRate = THREE.MathUtils.lerp(9, 4, smooth);
      const k = 1 - Math.exp(-moveRate * dt);
      root.position.x += (0 - root.position.x) * k;
      root.position.z += (0 - root.position.z) * k;
      this.routeBank = THREE.MathUtils.damp(this.routeBank, 0, bankRate * 0.8, dt);
      let dh = -this.routeHeading;
      while (dh > Math.PI) dh -= Math.PI * 2;
      while (dh < -Math.PI) dh += Math.PI * 2;
      this.routeHeading += dh * (1 - Math.exp(-THREE.MathUtils.lerp(10, 3, smooth) * dt));
    }
    root.rotation.y = this.routeHeading;
    root.scale.setScalar(1.12);

    // Hover at the configured altitude: base pivot + visual lift + bob.
    // 5 m ≈ 0.53, 20 m ≈ 0.80, 60 m ≈ 1.52 scene units.
    const bob = this.reducedMotion ? 0 : Math.sin(this.time * 2.6) * 0.018;
    this.tiltGroup.position.set(0, this.routeAltitudeY() + bob, 0);
    const speedK = THREE.MathUtils.clamp(
      (this.routeSettings.speedMps - ROUTE_LIMITS.speedMps.min) /
        (ROUTE_LIMITS.speedMps.max - ROUTE_LIMITS.speedMps.min),
      0,
      1,
    );
    this.tiltGroup.rotation.x = moving ? 0.045 + 0.065 * speedK : 0.025;
    this.tiltGroup.rotation.z = this.routeBank;

    // Fast prop wash while cruising, slow idle hover otherwise.
    const targetSpin = moving ? 28 : this.reducedMotion ? 3 : 4.5;
    this.spinSpeed = THREE.MathUtils.damp(this.spinSpeed, targetSpin, 4, dt);
    this.spinAngle += this.spinSpeed * dt;
    for (const r of this.model.rotors) r.group.rotation.y = this.spinAngle * r.dir;

    // Ground shadow follows the drone over the grid.
    this.blobShadow.position.set(root.position.x, 0.004, root.position.z);
    const bm = this.blobShadow.material as THREE.MeshBasicMaterial;
    bm.opacity = 0.36;
    this.blobShadow.scale.setScalar(0.7);

    this.routeLayer.update(this.time, this.routePlaying);
  }

  private pickGround(e: PointerEvent): RoutePoint | null {
    this.updatePointer(e);
    this.raycaster.setFromCamera(this.pointer, this.camera);
    if (!this.raycaster.ray.intersectPlane(this.groundPlane, this.routeHit)) return null;
    if (Math.abs(this.routeHit.x) > ROUTE.xMax || Math.abs(this.routeHit.z) > ROUTE.zMax) return null;
    return clampRoutePoint({ x: this.routeHit.x, z: this.routeHit.z });
  }

  dispose() {
    cancelAnimationFrame(this.raf);
    if (this.routeDoneTimer) window.clearTimeout(this.routeDoneTimer);
    this.routeLayer.dispose();
    const dom = this.renderer.domElement;
    dom.removeEventListener('pointerdown', this.onPointerDown);
    dom.removeEventListener('pointerup', this.onPointerUp);
    dom.removeEventListener('pointermove', this.onPointerMove);
    dom.removeEventListener('pointerleave', this.onPointerLeave);
    dom.removeEventListener('wheel', this.onWheel);
    window.removeEventListener('keydown', this.onKeyDown);
    this.ro.disconnect();
    this.controls.dispose();
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.geometry?.dispose();
        const mats = Array.isArray(m.material) ? m.material : [m.material];
        mats.forEach((mat) => {
          const std = mat as THREE.MeshStandardMaterial;
          std.map?.dispose();
          mat.dispose();
        });
      }
    });
    this.renderer.dispose();
    dom.remove();
  }

  // ------------------------------------------------------------------ flows
  private buildFlowSet(kind: 'power' | 'signal', tex: THREE.Texture) {
    const group = new THREE.Group();
    group.visible = false;
    this.flowGroup.add(group);
    const color = kind === 'power' ? 0xf0a53a : 0x1aa3a1;
    const items: FlowLine[] = [];

    const make = (
      a: (out: THREE.Vector3) => THREE.Vector3,
      b: (out: THREE.Vector3) => THREE.Vector3,
      arc: number,
      bend: number,
      phase: number,
    ) => {
      const geo = new THREE.BufferGeometry();
      const arr = new Float32Array(25 * 3);
      geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
      const mat = new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity: 0.55,
        depthTest: false,
        depthWrite: false,
      });
      const line = new THREE.Line(geo, mat);
      line.renderOrder = 15;
      line.frustumCulled = false;
      group.add(line);
      const sprites: THREE.Sprite[] = [];
      for (let i = 0; i < 2; i++) {
        const sm = new THREE.SpriteMaterial({
          map: tex,
          color: 0xffffff,
          transparent: true,
          opacity: 0.95,
          depthTest: false,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });
        const s = new THREE.Sprite(sm);
        s.scale.setScalar(0.24);
        s.renderOrder = 16;
        group.add(s);
        sprites.push(s);
      }
      items.push({ line, mat, a, b, arc, bend, sprites, phase });
    };

    const motorLocal = (i: number) => (out: THREE.Vector3) =>
      this.model.rotors[i].group.localToWorld(out.set(0, 0.05, 0));
    const battery = (out: THREE.Vector3) => this.model.parts.battery.objects[0].localToWorld(out.set(0, 0.66, -0.05));
    const esc = (out: THREE.Vector3) => this.model.parts.esc.objects[0].localToWorld(out.set(0, 0.27, 0.05));
    const fc = (out: THREE.Vector3) => this.model.parts.fc.objects[0].localToWorld(out.set(0, 0.36, 0));
    const rx = (out: THREE.Vector3) => this.model.parts.receiver.objects[0].localToWorld(out.set(0, 0.28, 0));

    if (kind === 'power') {
      make(battery, esc, 0.42, 0.15, 0);
      for (let i = 0; i < 4; i++) make(esc, motorLocal(i), 0.28, 0.12 * (i % 2 === 0 ? 1 : -1), 0.15 * i);
    } else {
      make(rx, fc, 0.24, -0.1, 0);
      make(fc, esc, 0.12, 0.08, 0.4);
      for (let i = 0; i < 4; i++) make(esc, motorLocal(i), 0.3, 0.12 * (i % 2 === 0 ? -1 : 1), 0.2 + 0.13 * i);
    }
    return { group, items };
  }

  private updateFlow(dt: number) {
    (['power', 'signal'] as const).forEach((kind) => {
      const set = this.flowSets[kind];
      const active = this.flowMode === kind && !this.routeMode;
      set.group.visible = active;
      if (!active) return;
      for (const item of set.items) {
        const a = item.a(this.tmp);
        const b = item.b(this.tmpB);
        const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
        // lateral bend so parallel lines do not overlap
        const dir = new THREE.Vector3().subVectors(b, a);
        const side = new THREE.Vector3(-dir.z, 0, dir.x).normalize().multiplyScalar(item.bend);
        mid.add(side);
        mid.y += item.arc;
        const curve = new THREE.QuadraticBezierCurve3(a.clone(), mid, b.clone());
        const positions = item.line.geometry.attributes.position as THREE.BufferAttribute;
        const N = 25;
        for (let i = 0; i < N; i++) {
          const p = curve.getPoint(i / (N - 1));
          positions.setXYZ(i, p.x, p.y, p.z);
        }
        positions.needsUpdate = true;
        item.line.geometry.computeBoundingSphere();
        item.sprites.forEach((s, i) => {
          const t = ((this.time * 0.55 + item.phase + i * 0.5) % 1 + 1) % 1;
          const p = curve.getPoint(t);
          s.position.copy(p);
          const fade = Math.sin(Math.PI * t);
          s.material.opacity = 0.25 + 0.7 * fade;
          s.scale.setScalar(0.16 + 0.12 * fade);
        });
      }
    });
  }

  // ------------------------------------------------------------------ loop helpers
  private applyExplode() {
    const e = this.routeMode ? 0 : this.explodeValue * this.explodeValue * (3 - 2 * this.explodeValue);
    for (const entry of this.model.explode) {
      entry.obj.position.copy(entry.base).addScaledVector(entry.dir, entry.dist * e);
    }
  }

  private applySim(dt: number) {
    const cfg = this.simConfig;
    const tele = this.simTele;
    stepFlight(this.flight, cfg, tele, dt);
    const f = this.flight;
    const t = THREE.MathUtils.clamp(cfg.throttle, 0, 1);

    // Altitude: 16 m of simulated flight maps to 1.28 scene units.
    const targetLift = Math.min(f.alt, 16) * 0.08;
    this.liftY = this.reducedMotion ? targetLift : THREE.MathUtils.damp(this.liftY, targetLift, 10, dt);

    // Pivot around the body centre; when the nose dips into the ground the
    // pivot rises so the craft appears to rest on its nose instead of sinking.
    const pivotComp = Math.max(0, Math.sin(Math.min(Math.abs(f.pitch), Math.PI / 2)) * 0.78 - 0.28);
    const cgWarn = cfg.armed && cgMode(cfg.cgPct) === 'warn';
    const wobble = cgWarn && !this.reducedMotion ? Math.sin(this.time * 6.3) * 0.02 : 0;
    const roll = Math.sign(cfg.cgPct) * 0.16 * f.tip + wobble;
    this.tiltGroup.position.y = 0.36 + this.liftY + pivotComp;
    this.tiltGroup.rotation.x = f.pitch;
    this.tiltGroup.rotation.z = roll;

    // Propellers
    const stalled = f.tip > 0.72;
    let targetSpin = 0;
    if (cfg.armed && !stalled) {
      targetSpin = this.reducedMotion ? 4 : 3.2 + t * 31;
      if (cgWarn) targetSpin *= 0.84 + 0.16 * Math.sin(this.time * 13);
      if (f.tip > 0.22) targetSpin *= 1 - 0.7 * Math.min(1, (f.tip - 0.22) / 0.5);
    }
    this.spinSpeed = THREE.MathUtils.damp(this.spinSpeed, targetSpin, cfg.armed ? 5 : 2.2, dt);
    this.spinAngle += this.spinSpeed * dt;
    for (const r of this.model.rotors) r.group.rotation.y = this.spinAngle * r.dir;

    // Status LEDs: teal breathing, amber blinking on sag, red on critical
    // voltage / tip-over, steady dim when disarmed.
    const led = this.model.ledMaterial;
    const lowV = cfg.armed && tele.current > 2 && tele.vCell < 3.35;
    const critV = cfg.armed && tele.current > 2 && tele.vCell < 3.05;
    if (!cfg.armed) {
      led.emissive.setHex(0x2ad4cc);
      led.emissiveIntensity = 0.55 + 0.25 * Math.sin(this.time * 1.7);
    } else if (f.tip > 0.5) {
      led.emissive.setHex(0xd64a3a);
      led.emissiveIntensity = 0.45 + 0.35 * Math.sin(this.time * 7);
    } else if (cgMode(cfg.cgPct) === 'tip' && f.tip > 0.02) {
      led.emissive.setHex(0xd64a3a);
      led.emissiveIntensity = 1.3 + 1.0 * Math.sin(this.time * 16);
    } else if (critV) {
      led.emissive.setHex(0xff3b2f);
      led.emissiveIntensity = 1.5 + 1.4 * (Math.sin(this.time * 18) > 0 ? 1 : 0);
    } else if (lowV) {
      led.emissive.setHex(0xf0a53a);
      led.emissiveIntensity = 1.25 + 0.85 * Math.abs(Math.sin(this.time * 6.5));
    } else {
      led.emissive.setHex(0x2ad4cc);
      led.emissiveIntensity = 1.7 + 0.7 * Math.sin(this.time * 9) + t * 0.8;
    }

    // Soft blob shadow fades and widens as the drone climbs.
    const bm = this.blobShadow.material as THREE.MeshBasicMaterial;
    bm.opacity = 0.8 * Math.max(0.15, 1 - this.liftY * 0.7);
    this.blobShadow.scale.setScalar(1 + this.liftY * 0.35 + f.tip * 0.22);
  }

  private applyHighlights(dt: number) {
    // Only the selected / hovered part lights up. With nothing selected the
    // model stays in its natural materials so it can be inspected as a whole.
    const pulse = this.reducedMotion ? 0.5 : 0.5 + 0.5 * Math.sin(this.time * 4.6);
    const e = this.routeMode ? 0 : this.explodeValue * this.explodeValue * (3 - 2 * this.explodeValue);
    for (const id of PART_ORDER) {
      const part = this.model.parts[id];
      let target = 0;
      let isSel = false;
      if (!this.routeMode && this.selected === id) {
        target = 1;
        isSel = true;
      } else if (!this.routeMode && this.hovered === id) {
        target = 0.55;
      }
      // Damped highlight level + amber selection mix.
      this.hl[id] = THREE.MathUtils.damp(this.hl[id], target, target > this.hl[id] ? 12 : 7, dt);
      if (this.hl[id] < 0.004) this.hl[id] = 0;
      this.hlSel[id] = THREE.MathUtils.damp(this.hlSel[id], isSel ? 1 : 0, 12, dt);
      const level = this.hl[id];

      // Selection pop: subtle scale bump around the part anchor with ease-back.
      let s = 1;
      if (this.popActive[id] && !this.reducedMotion) {
        this.popT[id] += dt;
        const t = this.popT[id];
        s = 1 + 0.075 * Math.exp(-t * 6.5) * Math.sin(t * 21);
        if (t > 1.15) {
          this.popActive[id] = false;
          s = 1;
        }
        this.popScale[id] = s;
      } else if (this.popScale[id] !== 1) {
        if (this.reducedMotion) {
          s = 1;
        } else {
          s = THREE.MathUtils.damp(this.popScale[id], 1, 16, dt);
          if (Math.abs(s - 1) < 0.0008) s = 1;
        }
        this.popScale[id] = s;
      }
      const flash = this.popActive[id] ? Math.exp(-this.popT[id] * 7) : 0;

      // Compose pop with explode each frame (positions are rebuilt from the
      // explode baselines so rapid selection changes leave no residue).
      const pivot = this.popPivot[id];
      for (const obj of part.objects) {
        const rec = this.popBase.get(obj);
        if (rec) obj.position.copy(rec.base).addScaledVector(rec.dir, rec.dist * e);
        if (s !== 1) {
          obj.scale.setScalar(s);
          obj.position.multiplyScalar(s).addScaledVector(pivot, 1 - s);
        } else {
          obj.scale.setScalar(1);
        }
      }

      for (const m of part.materials) {
        if (m === this.model.ledMaterial) continue;
        const base = m.userData.baseEmissiveIntensity ?? 1;
        const baseHex = m.userData.baseEmissive ?? 0;
        if (level > 0.004) {
          m.emissive.copy(HL_HOVER).lerp(HL_SELECT, this.hlSel[id]);
          m.emissiveIntensity = base * 0.25 + level * (0.42 + 0.10 * pulse + 0.34 * flash);
        } else {
          m.emissive.setHex(baseHex);
          m.emissiveIntensity = base;
        }
      }

      // ring markers
      const r = this.rings[id];
      const showRing = level > 0.01;
      const ringMat = r.ring.material as THREE.SpriteMaterial;
      const glowMat = r.glow.material as THREE.SpriteMaterial;
      const tex = isSel ? this.amberRingTex : this.tealRingTex;
      const gtex = isSel ? this.amberGlowTex : this.tealGlowTex;
      if (ringMat.map !== tex) ringMat.map = tex;
      if (glowMat.map !== gtex) glowMat.map = gtex;
      ringMat.opacity = THREE.MathUtils.damp(ringMat.opacity, showRing ? (isSel ? 0.95 : 0.55) : 0, 12, dt);
      glowMat.opacity = THREE.MathUtils.damp(glowMat.opacity, showRing ? (isSel ? 0.62 : 0.32) : 0, 12, dt);
      r.ring.scale.setScalar((isSel ? 0.4 : 0.3) + (isSel ? 0.05 : 0.02) * pulse);
      r.glow.scale.setScalar((isSel ? 0.7 : 0.45) + 0.08 * pulse);
      r.ring.visible = ringMat.opacity > 0.01;
      r.glow.visible = glowMat.opacity > 0.01;
    }
  }

  private resize() {
    const w = Math.max(this.container.clientWidth, 1);
    const h = Math.max(this.container.clientHeight, 1);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  private animate = () => {
    this.raf = requestAnimationFrame(this.animate);
    const now = performance.now();
    const dt = this.lastFrame === 0 ? 0.016 : Math.min((now - this.lastFrame) / 1000, 0.05);
    this.lastFrame = now;
    this.time += dt;

    // explode animation
    if (this.reducedMotion) this.explodeValue = this.explodeTarget;
    else this.explodeValue = THREE.MathUtils.damp(this.explodeValue, this.explodeTarget, 3.4, dt);
    if (Math.abs(this.explodeValue - this.explodeTarget) < 0.0005) this.explodeValue = this.explodeTarget;
    this.applyExplode();
    this.applySim(dt);
    if (this.routeMode) this.applyRoute(dt);

    // camera tween
    if (this.tween) {
      const k = Math.min(1, (this.time - this.tween.start) / this.tween.dur);
      const e = EASE(k);
      this.camera.position.lerpVectors(this.tween.p0, this.tween.p1, e);
      this.controls.target.lerpVectors(this.tween.t0, this.tween.t1, e);
      if (k >= 1) this.tween = null;
    }
    this.controls.update();
    if (this.routeMode) this.clampRouteControls();
    this.applyHighlights(dt);
    this.model.root.updateMatrixWorld(true);

    // hover raycast (only when pointer moved inside, not dragging, not in route mode)
    if (!this.routeMode && this.pointerInside && !this.dragging) {
      this.raycaster.setFromCamera(this.pointer, this.camera);
      const hits = this.raycaster.intersectObjects(this.model.pickables, false);
      let id: PartId | null = null;
      for (const h of hits) {
        const pid = h.object.userData.partId as PartId | undefined;
        if (pid) {
          id = pid;
          break;
        }
      }
      if (id !== this.hovered) {
        this.hovered = id;
        this.cb.onHover?.(id);
        this.renderer.domElement.style.cursor = id ? 'pointer' : this.dragging ? 'grabbing' : 'grab';
      }
    }

    this.updateFlow(dt);

    this.renderer.render(this.scene, this.camera);
  };

  // ------------------------------------------------------------------ events
  private cancelTween() {
    this.tween = null;
  }

  private updatePointer(e: PointerEvent) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  private onPointerDown = (e: PointerEvent) => {
    this.cancelTween();
    this.updatePointer(e);
    this.pointerDown = { x: e.clientX, y: e.clientY, t: performance.now() };
    this.dragging = true;
    this.renderer.domElement.style.cursor = 'grabbing';
  };

  private onPointerMove = (e: PointerEvent) => {
    this.updatePointer(e);
    this.pointerInside = true;
    if (this.routeMode) this.renderer.domElement.style.cursor = this.dragging ? 'grabbing' : 'crosshair';
  };

  private onPointerLeave = () => {
    this.pointerInside = false;
    if (this.hovered) {
      this.hovered = null;
      this.cb.onHover?.(null);
    }
    this.renderer.domElement.style.cursor = this.routeMode ? 'crosshair' : 'grab';
  };

  private onPointerUp = (e: PointerEvent) => {
    this.dragging = false;
    this.renderer.domElement.style.cursor = this.routeMode ? 'crosshair' : this.hovered ? 'pointer' : 'grab';
    const down = this.pointerDown;
    this.pointerDown = null;
    if (!down) return;
    const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
    const dt = performance.now() - down.t;
    if (moved > 6 || dt > 600) return;
    if (this.routeMode) {
      const pt = this.pickGround(e);
      if (pt) this.cb.onRoutePoint?.(pt);
      return;
    }
    this.updatePointer(e);
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.model.pickables, false);
    let id: PartId | null = null;
    for (const h of hits) {
      const pid = h.object.userData.partId as PartId | undefined;
      if (pid) {
        id = pid;
        break;
      }
    }
    this.cb.onSelect?.(id);
  };

  private onWheel = () => {
    this.cancelTween();
  };

  private onKeyDown = (e: KeyboardEvent) => {
    const t = e.target as HTMLElement | null;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (this.routeMode) return;
    const k = e.key.toLowerCase();
    if (k === 'q') {
      this.rotateBy(-Math.PI / 12);
      e.preventDefault();
    } else if (k === 'e') {
      this.rotateBy(Math.PI / 12);
      e.preventDefault();
    } else if (k === 'w') {
      this.panBy(0, 1);
      e.preventDefault();
    } else if (k === 's') {
      this.panBy(0, -1);
      e.preventDefault();
    } else if (k === 'a') {
      this.panBy(-1, 0);
      e.preventDefault();
    } else if (k === 'd') {
      this.panBy(1, 0);
      e.preventDefault();
    } else if (k === 'r') {
      const exploded = this.explodeTarget > 0.75;
      this.resetView(exploded);
      e.preventDefault();
    } else if (k === '+' || k === '=') {
      this.zoomBy(0.86);
      e.preventDefault();
    } else if (k === '-' || k === '_') {
      this.zoomBy(1.16);
      e.preventDefault();
    }
  };
}
