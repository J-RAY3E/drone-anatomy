import * as THREE from 'three';

/**
 * Top-down "route mode" layer: a didactic navigation grid drawn on the ground
 * plane plus numbered waypoints and the planned route (origin → points → origin).
 *
 * It is rendered in the scene (not DOM) so it shares perspective, lighting
 * overlay and occlusion with the drone. Interaction (raycasting the ground and
 * adding/removing points) lives in DroneScene + Stage.
 */

export interface RoutePoint {
  x: number;
  z: number;
}

/**
 * User-facing flight settings for route mode. They drive the actual flight:
 * speed -> route duration, altitude -> hovering height of the drone model,
 * smoothing -> how quickly the drone turns/banks into each waypoint segment.
 */
export interface RouteSettings {
  /** Cruise speed in simulated metres per second. */
  speedMps: number;
  /** Hover altitude in simulated metres. */
  altitudeM: number;
  /** Turn smoothing: 0 = snappy, 1 = smooth. */
  smoothing: number;
}

/** Playable area on the grid (world units). 1 unit = 10 simulated metres. */
export const ROUTE = {
  xMin: -3.1,
  xMax: 3.1,
  zMin: -2.6,
  zMax: 2.6,
  planeW: 7.2,
  planeH: 6.4,
  metersPerUnit: 10,
  /** Didactic cruise speed (≈ 43 km/h): plausible for a 5″ FPV, simplified. */
  speedMps: 12,
  maxPoints: 10,
} as const;

export const ROUTE_LIMITS = {
  speedMps: { min: 4, max: 24, step: 1 },
  altitudeM: { min: 5, max: 60, step: 5 },
  smoothing: { min: 0, max: 1, step: 0.05 },
} as const;

export const ROUTE_DEFAULTS: RouteSettings = {
  speedMps: ROUTE.speedMps,
  altitudeM: 20,
  smoothing: 0.5,
};

function snapToStep(value: number, min: number, max: number, step: number): number {
  const clamped = Math.min(max, Math.max(min, value));
  const snapped = min + Math.round((clamped - min) / step) * step;
  return Math.min(max, Math.max(min, Number(snapped.toFixed(4))));
}

/** Sanitize persisted/partial settings into a valid, step-aligned RouteSettings. */
export function clampRouteSettings(input: unknown): RouteSettings {
  const raw = (typeof input === 'object' && input !== null ? input : {}) as Record<string, unknown>;
  const pick = (key: keyof RouteSettings, fallback: number) => {
    const v = raw[key];
    return typeof v === 'number' && Number.isFinite(v) ? v : fallback;
  };
  return {
    speedMps: snapToStep(
      pick('speedMps', ROUTE_DEFAULTS.speedMps),
      ROUTE_LIMITS.speedMps.min,
      ROUTE_LIMITS.speedMps.max,
      ROUTE_LIMITS.speedMps.step,
    ),
    altitudeM: snapToStep(
      pick('altitudeM', ROUTE_DEFAULTS.altitudeM),
      ROUTE_LIMITS.altitudeM.min,
      ROUTE_LIMITS.altitudeM.max,
      ROUTE_LIMITS.altitudeM.step,
    ),
    smoothing: snapToStep(
      pick('smoothing', ROUTE_DEFAULTS.smoothing),
      ROUTE_LIMITS.smoothing.min,
      ROUTE_LIMITS.smoothing.max,
      ROUTE_LIMITS.smoothing.step,
    ),
  };
}

export function clampRoutePoint(p: RoutePoint): RoutePoint {
  return {
    x: Math.min(ROUTE.xMax, Math.max(ROUTE.xMin, p.x)),
    z: Math.min(ROUTE.zMax, Math.max(ROUTE.zMin, p.z)),
  };
}

/** Loop length in simulated metres: origin → points → origin. */
export function routeDistanceM(points: RoutePoint[]): number {
  if (points.length === 0) return 0;
  let len = 0;
  let px = 0;
  let pz = 0;
  for (const p of points) {
    len += Math.hypot(p.x - px, p.z - pz);
    px = p.x;
    pz = p.z;
  }
  len += Math.hypot(px, pz);
  return len * ROUTE.metersPerUnit;
}

/** Rough flight time in seconds at the given cruise speed. */
export function routeTimeS(points: RoutePoint[], speedMps: number = ROUTE.speedMps): number {
  const speed = Number.isFinite(speedMps) && speedMps > 0 ? speedMps : ROUTE.speedMps;
  return routeDistanceM(points) / speed;
}

// Light pastel palette matching the redesign: cream plate, periwinkle grid,
// amber accents and ink labels. Works on both lavender (ITMO) and cream (Coffee).
const PERIWINKLE = '#6f63d8';
const AMBER = '#d99a3e';
const INK = '#4c4766';
const CREAM = '#fffdf9';
const PERIWINKLE_HEX = 0x6f63d8;
const AMBER_HEX = 0xd99a3e;
const CREAM_HEX = 0xfffdf9;

function makeGridTexture(): THREE.CanvasTexture {
  const W = 1024;
  const H = Math.round((W * ROUTE.planeH) / ROUTE.planeW); // 910
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d');
  if (g) {
    const px = (x: number) => ((x + ROUTE.planeW / 2) / ROUTE.planeW) * W;
    const pz = (z: number) => ((z + ROUTE.planeH / 2) / ROUTE.planeH) * H;

    // Plate background: translucent cream so page texture and shadows show through.
    g.clearRect(0, 0, W, H);
    g.fillStyle = 'rgba(255, 253, 249, 0.92)';
    g.fillRect(0, 0, W, H);

    // Soft pastel wash: a hint of periwinkle in the middle, warm cream at the edges.
    const grad = g.createRadialGradient(W / 2, H / 2, W * 0.08, W / 2, H / 2, W * 0.72);
    grad.addColorStop(0, 'rgba(111, 99, 216, 0.05)');
    grad.addColorStop(1, 'rgba(217, 154, 62, 0.07)');
    g.fillStyle = grad;
    g.fillRect(0, 0, W, H);

    // Minor grid every 0.5 unit, major every 1 unit.
    const minor = 0.5;
    const major = 1;
    const line = (x1: number, y1: number, x2: number, y2: number, color: string, width: number, dash: number[] = []) => {
      g.save();
      g.strokeStyle = color;
      g.lineWidth = width;
      g.setLineDash(dash);
      g.beginPath();
      g.moveTo(x1, y1);
      g.lineTo(x2, y2);
      g.stroke();
      g.restore();
    };
    for (let x = -ROUTE.planeW / 2; x <= ROUTE.planeW / 2 + 1e-6; x += minor) {
      const isMajor = Math.abs(x / major - Math.round(x / major)) < 1e-6;
      const isAxis = Math.abs(x) < 1e-6;
      line(px(x), 0, px(x), H, isAxis ? 'rgba(217, 154, 62, 0.55)' : isMajor ? 'rgba(111, 99, 216, 0.3)' : 'rgba(111, 99, 216, 0.12)', isAxis || isMajor ? 1.5 : 1);
    }
    for (let z = -ROUTE.planeH / 2; z <= ROUTE.planeH / 2 + 1e-6; z += minor) {
      const isMajor = Math.abs(z / major - Math.round(z / major)) < 1e-6;
      const isAxis = Math.abs(z) < 1e-6;
      line(0, pz(z), W, pz(z), isAxis ? 'rgba(217, 154, 62, 0.55)' : isMajor ? 'rgba(111, 99, 216, 0.3)' : 'rgba(111, 99, 216, 0.12)', isAxis || isMajor ? 1.5 : 1);
    }

    // Range rings around origin (1, 2, 3 units = 10/20/30 m).
    g.save();
    g.strokeStyle = 'rgba(111, 99, 216, 0.3)';
    g.lineWidth = 1.5;
    g.setLineDash([7, 7]);
    for (const r of [1, 2, 3]) {
      const rx = (r / ROUTE.planeW) * W;
      const ry = (r / ROUTE.planeH) * H;
      g.beginPath();
      g.ellipse(px(0), pz(0), rx, ry, 0, 0, Math.PI * 2);
      g.stroke();
    }
    g.restore();

    // Playable bounds frame (dashed) + outer border bracket.
    g.save();
    g.strokeStyle = 'rgba(111, 99, 216, 0.58)';
    g.lineWidth = 2;
    g.setLineDash([12, 8]);
    g.strokeRect(px(ROUTE.xMin), pz(ROUTE.zMin), px(ROUTE.xMax) - px(ROUTE.xMin), pz(ROUTE.zMax) - pz(ROUTE.zMin));
    g.restore();
    g.save();
    g.strokeStyle = 'rgba(76, 71, 102, 0.24)';
    g.lineWidth = 2.5;
    g.strokeRect(14, 14, W - 28, H - 28);
    // Corner brackets
    g.strokeStyle = AMBER;
    g.lineWidth = 4;
    const B = 34;
    const corners: [number, number, number, number][] = [
      [14, 14, 1, 1],
      [W - 14, 14, -1, 1],
      [14, H - 14, 1, -1],
      [W - 14, H - 14, -1, -1],
    ];
    for (const [cx, cy, sx, sy] of corners) {
      g.beginPath();
      g.moveTo(cx + sx * B, cy);
      g.lineTo(cx, cy);
      g.lineTo(cx, cy + sy * B);
      g.stroke();
    }
    g.restore();

    // Scale labels along edges + centre cross + start label + north marker.
    g.save();
    g.fillStyle = INK;
    g.font = '500 19px "JetBrains Mono", ui-monospace, monospace';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    for (const x of [-3, -2, -1, 1, 2, 3]) {
      g.globalAlpha = Math.abs(x) % 2 === 0 ? 0.84 : 0.6;
      g.fillText(`${Math.abs(x) * ROUTE.metersPerUnit}`, px(x), 34);
      g.fillText(`${Math.abs(x) * ROUTE.metersPerUnit}`, px(x), H - 34);
    }
    for (const z of [-2, -1, 1, 2]) {
      g.globalAlpha = 0.66;
      g.fillText(`${Math.abs(z) * ROUTE.metersPerUnit}`, 44, pz(z));
      g.fillText(`${Math.abs(z) * ROUTE.metersPerUnit}`, W - 44, pz(z));
    }
    g.globalAlpha = 1;
    g.fillStyle = PERIWINKLE;
    g.font = '700 20px "JetBrains Mono", ui-monospace, monospace';
    g.fillText('СТАРТ · START', px(0), pz(0) + 34);
    g.globalAlpha = 0.9;
    g.fillStyle = 'rgba(76, 71, 102, 0.72)';
    g.fillText('GRID · 5 m', W - 152, H - 34);
    // North arrow (top = -z)
    g.strokeStyle = AMBER;
    g.fillStyle = AMBER;
    g.lineWidth = 2.5;
    g.beginPath();
    g.moveTo(W / 2, 60);
    g.lineTo(W / 2 - 9, 82);
    g.lineTo(W / 2 + 9, 82);
    g.closePath();
    g.fill();
    g.beginPath();
    g.moveTo(W / 2, 60);
    g.lineTo(W / 2, 106);
    g.stroke();
    g.font = '700 18px "JetBrains Mono", ui-monospace, monospace';
    g.fillText('С · N', W / 2, 122);
    g.restore();

    // Origin crosshair.
    g.save();
    g.strokeStyle = 'rgba(111, 99, 216, 0.8)';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(px(0) - 16, pz(0));
    g.lineTo(px(0) + 16, pz(0));
    g.moveTo(px(0), pz(0) - 16);
    g.lineTo(px(0), pz(0) + 16);
    g.stroke();
    g.beginPath();
    g.arc(px(0), pz(0), 7, 0, Math.PI * 2);
    g.stroke();
    g.restore();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function makeNumberTexture(n: number, accent: string): THREE.CanvasTexture {
  const S = 128;
  const c = document.createElement('canvas');
  c.width = S;
  c.height = S;
  const g = c.getContext('2d');
  if (g) {
    g.clearRect(0, 0, S, S);
    // soft pastel halo (no dark glow)
    const halo = g.createRadialGradient(S / 2, S / 2, 30, S / 2, S / 2, 62);
    halo.addColorStop(0, 'rgba(76, 71, 102, 0.22)');
    halo.addColorStop(1, 'rgba(76, 71, 102, 0)');
    g.fillStyle = halo;
    g.fillRect(0, 0, S, S);
    // cream disc with an accent ring
    g.beginPath();
    g.arc(S / 2, S / 2, 41, 0, Math.PI * 2);
    g.fillStyle = CREAM;
    g.fill();
    g.lineWidth = 7;
    g.strokeStyle = accent;
    g.stroke();
    // ink number
    g.fillStyle = INK;
    g.font = '700 62px "Roboto Condensed", "Arial Narrow", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(String(n), S / 2, S / 2 + 4);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Build a flat ribbon along a polyline on the ground plane. */
function ribbonGeometry(pts: { x: number; z: number }[], width: number, dashed = false): THREE.BufferGeometry {
  const positions: number[] = [];
  const y = 0.026;
  const half = width / 2;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const len = Math.hypot(dx, dz);
    if (len < 1e-5) continue;
    const nx = (-dz / len) * half;
    const nz = (dx / len) * half;
    const pushQuad = (t0: number, t1: number) => {
      const ax = a.x + dx * t0;
      const az = a.z + dz * t0;
      const bx = a.x + dx * t1;
      const bz = a.z + dz * t1;
      positions.push(
        ax + nx, y, az + nz,
        ax - nx, y, az - nz,
        bx + nx, y, bz + nz,
        ax - nx, y, az - nz,
        bx - nx, y, bz - nz,
        bx + nx, y, bz + nz,
      );
    };
    if (!dashed) {
      pushQuad(0, 1);
    } else {
      const dash = 0.18;
      const gap = 0.14;
      const period = dash + gap;
      const count = Math.floor(len / period);
      for (let k = 0; k < count; k++) {
        pushQuad((k * period) / len, Math.min(1, (k * period + dash) / len));
      }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.computeBoundingSphere();
  return geo;
}

interface MarkerEntry {
  group: THREE.Group;
  textures: THREE.Texture[];
  materials: THREE.Material[];
  geometries: THREE.BufferGeometry[];
}

export class RouteLayer {
  readonly group = new THREE.Group();
  private grid: THREE.Mesh;
  private gridTex: THREE.Texture;
  private gridMat: THREE.MeshBasicMaterial;
  private pathMain: THREE.Mesh;
  private pathMainMat: THREE.MeshBasicMaterial;
  private pathReturn: THREE.Mesh;
  private pathReturnMat: THREE.MeshBasicMaterial;
  private markers = new THREE.Group();
  private entries: MarkerEntry[] = [];
  private pulses: THREE.Sprite[] = [];

  constructor() {
    this.group.visible = false;
    this.group.renderOrder = -3;

    this.gridTex = makeGridTexture();
    this.gridMat = new THREE.MeshBasicMaterial({
      map: this.gridTex,
      transparent: true,
      opacity: 0.96,
      depthWrite: false,
      toneMapped: false,
    });
    this.grid = new THREE.Mesh(new THREE.PlaneGeometry(ROUTE.planeW, ROUTE.planeH), this.gridMat);
    this.grid.rotation.x = -Math.PI / 2;
    this.grid.position.y = 0.002;
    this.grid.renderOrder = -3;
    this.group.add(this.grid);

    this.pathMainMat = new THREE.MeshBasicMaterial({
      color: PERIWINKLE_HEX,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
      toneMapped: false,
      side: THREE.DoubleSide,
    });
    this.pathMain = new THREE.Mesh(new THREE.BufferGeometry(), this.pathMainMat);
    this.pathMain.renderOrder = 14;
    this.group.add(this.pathMain);

    this.pathReturnMat = new THREE.MeshBasicMaterial({
      color: AMBER_HEX,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      toneMapped: false,
      side: THREE.DoubleSide,
    });
    this.pathReturn = new THREE.Mesh(new THREE.BufferGeometry(), this.pathReturnMat);
    this.pathReturn.renderOrder = 14;
    this.group.add(this.pathReturn);

    this.group.add(this.markers);
  }

  setVisible(v: boolean) {
    this.group.visible = v;
  }

  /** Replace waypoints; rebuilds the route ribbon and numbered markers. */
  setWaypoints(points: RoutePoint[]) {
    // Paths
    this.pathMain.geometry.dispose();
    this.pathReturn.geometry.dispose();
    if (points.length > 0) {
      const main = [{ x: 0, z: 0 }, ...points.map((p) => ({ x: p.x, z: p.z }))];
      this.pathMain.geometry = ribbonGeometry(main, 0.075);
      const last = points[points.length - 1];
      this.pathReturn.geometry = ribbonGeometry(
        [
          { x: last.x, z: last.z },
          { x: 0, z: 0 },
        ],
        0.05,
        true,
      );
    } else {
      this.pathMain.geometry = new THREE.BufferGeometry();
      this.pathReturn.geometry = new THREE.BufferGeometry();
    }

    // Clear previous markers
    for (const e of this.entries) {
      this.markers.remove(e.group);
      e.geometries.forEach((g) => g.dispose());
      e.materials.forEach((m) => m.dispose());
      e.textures.forEach((t) => t.dispose());
    }
    this.entries = [];
    for (const p of this.pulses) {
      this.markers.remove(p);
      p.material.map?.dispose();
      p.material.dispose();
    }
    this.pulses = [];

    points.forEach((p, i) => {
      const isLast = i === points.length - 1;
      const accent = isLast ? AMBER : PERIWINKLE;
      const accentHex = isLast ? AMBER_HEX : PERIWINKLE_HEX;
      const g = new THREE.Group();
      g.position.set(p.x, 0, p.z);

      const discGeo = new THREE.CircleGeometry(0.145, 28);
      const discMat = new THREE.MeshBasicMaterial({
        color: CREAM_HEX,
        transparent: true,
        opacity: 0.96,
        depthWrite: false,
        toneMapped: false,
      });
      const disc = new THREE.Mesh(discGeo, discMat);
      disc.rotation.x = -Math.PI / 2;
      disc.position.y = 0.03;
      disc.renderOrder = 15;
      g.add(disc);

      const ringGeo = new THREE.RingGeometry(0.13, 0.17, 32);
      const ringMat = new THREE.MeshBasicMaterial({
        color: accentHex,
        transparent: true,
        opacity: 0.95,
        depthWrite: false,
        toneMapped: false,
        side: THREE.DoubleSide,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.034;
      ring.renderOrder = 16;
      g.add(ring);

      const tex = makeNumberTexture(i + 1, accent);
      const spMat = new THREE.SpriteMaterial({
        map: tex,
        transparent: true,
        depthTest: false,
        depthWrite: false,
        toneMapped: false,
      });
      const sp = new THREE.Sprite(spMat);
      sp.position.y = 0.19;
      sp.scale.setScalar(0.34);
      sp.renderOrder = 18;
      g.add(sp);

      this.markers.add(g);
      this.entries.push({
        group: g,
        textures: [tex],
        materials: [discMat, ringMat, spMat],
        geometries: [discGeo, ringGeo],
      });
    });
  }

  /** Subtle pulse on the destination marker while the route is ready. */
  update(time: number, playing: boolean) {
    const n = this.entries.length;
    if (n === 0) return;
    const last = this.entries[n - 1].group;
    const k = 1 + (playing ? 0.1 : 0.06) * Math.sin(time * (playing ? 6 : 3));
    last.scale.setScalar(k);
    if (n > 1 && this.entries[n - 2]) this.entries[n - 2].group.scale.setScalar(1);
  }

  dispose() {
    this.grid.geometry.dispose();
    this.gridMat.dispose();
    this.gridTex.dispose();
    this.pathMain.geometry.dispose();
    this.pathMainMat.dispose();
    this.pathReturn.geometry.dispose();
    this.pathReturnMat.dispose();
    for (const e of this.entries) {
      e.geometries.forEach((g) => g.dispose());
      e.materials.forEach((m) => m.dispose());
      e.textures.forEach((t) => t.dispose());
    }
    this.entries = [];
    for (const p of this.pulses) {
      p.material.map?.dispose();
      p.material.dispose();
    }
    this.pulses = [];
  }
}
