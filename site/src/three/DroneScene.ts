import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { PART_ORDER, PARTS } from '../data/parts';
import type { FlowMode, PartId } from '../data/types';
import { buildDrone, type DroneModel } from './buildDrone';
import { glowTexture, ringTexture, softShadowTexture } from './textures';

export interface SceneCallbacks {
  onHover?: (id: PartId | null) => void;
  onSelect?: (id: PartId | null) => void;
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
  private clock = new THREE.Clock();
  private raf = 0;
  private model: DroneModel;
  private time = 0;
  private reducedMotion = false;

  private selected: PartId | null = null;
  private hovered: PartId | null = null;
  private chapterParts: Set<PartId> = new Set();

  private explodeTarget = 0;
  private explodeValue = 0;
  private flowMode: FlowMode = 'off';

  private armed = false;
  private throttle = 0;
  private simAlt = 0;
  private simVel = 0;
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
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.02;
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
      this.scene.environmentIntensity = 0.6;
      pmrem.dispose();
    } catch {
      /* environment is optional */
    }

    // Lights
    const hemi = new THREE.HemisphereLight(0xfff4e2, 0x6b5a48, 0.85);
    this.scene.add(hemi);

    const key = new THREE.DirectionalLight(0xfff1dc, 2.35);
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
    key.shadow.normalBias = 0.025;
    key.shadow.radius = 5;
    this.scene.add(key);
    this.scene.add(key.target);

    const fill = new THREE.DirectionalLight(0xbfd8e6, 0.75);
    fill.position.set(-5, 3.5, -3);
    this.scene.add(fill);

    const rim = new THREE.DirectionalLight(0x2ab5b0, 0.5);
    rim.position.set(-2, 2.5, -6);
    this.scene.add(rim);

    // Model
    this.model = buildDrone();
    this.scene.add(this.model.root);

    // Ground: shadow catcher + soft blob
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(16, 16),
      new THREE.ShadowMaterial({ opacity: 0.16, color: 0x2c2114 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    ground.position.y = 0;
    this.scene.add(ground);

    this.blobShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(4.6, 4.6),
      new THREE.MeshBasicMaterial({
        map: softShadowTexture(),
        transparent: true,
        opacity: 0.8,
        depthWrite: false,
      }),
    );
    this.blobShadow.rotation.x = -Math.PI / 2;
    this.blobShadow.position.y = 0.004;
    this.blobShadow.renderOrder = -2;
    this.scene.add(this.blobShadow);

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

    this.clock.start();
    this.animate();
  }

  private tealRingTex: THREE.Texture;
  private amberRingTex: THREE.Texture;
  private tealGlowTex: THREE.Texture;
  private amberGlowTex: THREE.Texture;

  // ------------------------------------------------------------------ public API
  setSelected(id: PartId | null) {
    this.selected = id;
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

  setSim(armed: boolean, throttle: number) {
    this.armed = armed;
    this.throttle = THREE.MathUtils.clamp(throttle, 0, 1);
  }

  setReducedMotion(v: boolean) {
    this.reducedMotion = v;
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

  dispose() {
    cancelAnimationFrame(this.raf);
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
      const active = this.flowMode === kind;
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
    const e = this.explodeValue * this.explodeValue * (3 - 2 * this.explodeValue);
    for (const entry of this.model.explode) {
      entry.obj.position.copy(entry.base).addScaledVector(entry.dir, entry.dist * e);
    }
  }

  private applySim(dt: number) {
    const armed = this.armed;
    const t = this.throttle;
    if (armed) {
      const thrustKg = 4 * 1.2 * t * t;
      const accel = (thrustKg / 0.65 - 1) * 9.81;
      this.simVel += accel * dt;
      this.simAlt += this.simVel * dt;
      if (this.simAlt <= 0 && this.simVel < 0) {
        this.simAlt = 0;
        this.simVel = 0;
      }
      if (this.simAlt > 26) {
        this.simAlt = 26;
        this.simVel = Math.min(0, this.simVel);
      }
    } else {
      this.simVel = 0;
      this.simAlt = THREE.MathUtils.damp(this.simAlt, 0, 5, dt);
      if (this.simAlt < 0.001) this.simAlt = 0;
    }
    const targetLift = Math.min(this.simAlt * 0.085, 1.1) * (1 - 0.5 * this.explodeValue);
    this.liftY = THREE.MathUtils.damp(this.liftY, targetLift, 7, dt);
    this.model.lift.position.y = this.liftY;

    const targetSpin = armed ? 3.2 + t * 31 : 0;
    this.spinSpeed = THREE.MathUtils.damp(this.spinSpeed, targetSpin, armed ? 5 : 2.2, dt);
    this.spinAngle += this.spinSpeed * dt;
    for (const r of this.model.rotors) r.group.rotation.y = this.spinAngle * r.dir;

    // LED status
    const led = this.model.ledMaterial;
    if (armed) {
      led.emissiveIntensity = 1.7 + 0.7 * Math.sin(this.time * 9) + t * 0.8;
    } else {
      led.emissiveIntensity = 0.55 + 0.25 * Math.sin(this.time * 1.7);
    }
    // blob shadow fades when drone climbs
    const bm = this.blobShadow.material as THREE.MeshBasicMaterial;
    bm.opacity = 0.8 * Math.max(0.15, 1 - this.liftY * 0.7);
    this.blobShadow.scale.setScalar(1 + this.liftY * 0.35);
  }

  private applyHighlights() {
    const pulse = 0.5 + 0.5 * Math.sin(this.time * 4.4);
    for (const id of PART_ORDER) {
      const part = this.model.parts[id];
      let level = 0;
      let mode: 'sel' | 'chapter' = 'chapter';
      if (this.selected === id) {
        level = 1;
        mode = 'sel';
      } else if (this.hovered === id) {
        level = 0.62;
      } else if (this.chapterParts.has(id)) {
        level = 0.36;
      }
      const color = new THREE.Color(PARTS[id].color);
      for (const m of part.materials) {
        if (m === this.model.ledMaterial) continue;
        const base = m.userData.baseEmissiveIntensity ?? 1;
        const baseHex = m.userData.baseEmissive ?? 0;
        if (level > 0.01) {
          m.emissive.copy(color);
          m.emissiveIntensity = base * 0.6 + level * (0.42 + 0.22 * pulse);
        } else {
          m.emissive.setHex(baseHex);
          m.emissiveIntensity = base;
        }
      }
      // ring markers
      const r = this.rings[id];
      const showRing = level > 0.01;
      const isSel = mode === 'sel' && level === 1;
      const ringMat = r.ring.material as THREE.SpriteMaterial;
      const glowMat = r.glow.material as THREE.SpriteMaterial;
      const tex = isSel ? this.amberRingTex : this.tealRingTex;
      const gtex = isSel ? this.amberGlowTex : this.tealGlowTex;
      if (ringMat.map !== tex) ringMat.map = tex;
      if (glowMat.map !== gtex) glowMat.map = gtex;
      ringMat.opacity = THREE.MathUtils.damp(ringMat.opacity, showRing ? (isSel ? 0.95 : 0.55) : 0, 10, 0.016);
      glowMat.opacity = THREE.MathUtils.damp(glowMat.opacity, showRing ? (isSel ? 0.62 : 0.32) : 0, 10, 0.016);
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
    const dt = Math.min(this.clock.getDelta(), 0.05);
    this.time += dt;

    // explode animation
    if (this.reducedMotion) this.explodeValue = this.explodeTarget;
    else this.explodeValue = THREE.MathUtils.damp(this.explodeValue, this.explodeTarget, 3.4, dt);
    if (Math.abs(this.explodeValue - this.explodeTarget) < 0.0005) this.explodeValue = this.explodeTarget;
    this.applyExplode();
    this.applySim(dt);

    // camera tween
    if (this.tween) {
      const k = Math.min(1, (this.time - this.tween.start) / this.tween.dur);
      const e = EASE(k);
      this.camera.position.lerpVectors(this.tween.p0, this.tween.p1, e);
      this.controls.target.lerpVectors(this.tween.t0, this.tween.t1, e);
      if (k >= 1) this.tween = null;
    }
    this.controls.update();
    this.model.root.updateMatrixWorld(true);

    // hover raycast (only when pointer moved inside and not dragging)
    if (this.pointerInside && !this.dragging) {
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

    this.applyHighlights();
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
  };

  private onPointerLeave = () => {
    this.pointerInside = false;
    if (this.hovered) {
      this.hovered = null;
      this.cb.onHover?.(null);
    }
    this.renderer.domElement.style.cursor = 'grab';
  };

  private onPointerUp = (e: PointerEvent) => {
    this.dragging = false;
    this.renderer.domElement.style.cursor = this.hovered ? 'pointer' : 'grab';
    const down = this.pointerDown;
    this.pointerDown = null;
    if (!down) return;
    const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
    const dt = performance.now() - down.t;
    if (moved > 6 || dt > 600) return;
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
