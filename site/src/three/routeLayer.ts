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

/** Rough flight time in seconds at the didactic cruise speed. */
export function routeTimeS(points: RoutePoint[]): number {
  return routeDistanceM(points) / ROUTE.speedMps;
}

const TEAL = '#2bd2d0';
const AMBER = '#e0a744';
const INK = '#f5e8c9';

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

    // Plate background (semi-transparent so wood grain / shadows stay present).
    g.clearRect(0, 0, W, H);
    g.fillStyle = 'rgba(13, 27, 26, 0.88)';
    g.fillRect(0, 0, W, H);

    // Vignette-ish radial + subtle scanline texture.
    const grad = g.createRadialGradient(W / 2, H / 2, W * 0.1, W / 2, H / 2, W * 0.72);
    grad.addColorStop(0, 'rgba(43, 210, 208, 0.08)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0.22)');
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
      line(px(x), 0, px(x), H, isAxis ? 'rgba(224, 167, 68, 0.34)' : isMajor ? 'rgba(43, 210, 208, 0.28)' : 'rgba(43, 210, 208, 0.1)', isAxis || isMajor ? 1.6 : 1);
    }
    for (let z = -ROUTE.planeH / 2; z <= ROUTE.planeH / 2 + 1e-6; z += minor) {
      const isMajor = Math.abs(z / major - Math.round(z / major)) < 1e-6;
      const isAxis = Math.abs(z) < 1e-6;
      line(0, pz(z), W, pz(z), isAxis ? 'rgba(224, 167, 68, 0.34)' : isMajor ? 'rgba(43, 210, 208, 0.28)' : 'rgba(43, 210, 208, 0.1)', isAxis || isMajor ? 1.6 : 1);
    }

    // Range rings around origin (1, 2, 3 units = 10/20/30 m).
    g.save();
    g.strokeStyle = 'rgba(43, 210, 208, 0.3)';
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
    g.strokeStyle = 'rgba(43, 210, 208, 0.55)';
    g.lineWidth = 2;
    g.setLineDash([12, 8]);
    g.strokeRect(px(ROUTE.xMin), pz(ROUTE.zMin), px(ROUTE.xMax) - px(ROUTE.xMin), pz(ROUTE.zMax) - pz(ROUTE.zMin));
    g.restore();
    g.save();
    g.strokeStyle = 'rgba(245, 232, 201, 0.34)';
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
      g.globalAlpha = Math.abs(x) % 2 === 0 ? 0.82 : 0.55;
      g.fillText(`${Math.abs(x) * ROUTE.metersPerUnit}`, px(x), 34);
      g.fillText(`${Math.abs(x) * ROUTE.metersPerUnit}`, px(x), H - 34);
    }
    for (const z of [-2, -1, 1, 2]) {
      g.globalAlpha = 0.6;
      g.fillText(`${Math.abs(z) * ROUTE.metersPerUnit}`, 44, pz(z));
      g.fillText(`${Math.abs(z) * ROUTE.metersPerUnit}`, W - 44, pz(z));
    }
    g.globalAlpha = 1;
    g.fillStyle = TEAL;
    g.font = '700 20px "JetBrains Mono", ui-monospace, monospace';
    g.fillText('СТАРТ · START', px(0), pz(0) + 34);
    g.globalAlpha = 0.9;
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
    g.strokeStyle = 'rgba(245, 232, 201, 0.8)';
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
    // soft glow
    const glow = g.createRadialGradient(S / 2, S / 2, 26, S / 2, S / 2, 62);
    glow.addColorStop(0, 'rgba(0, 0, 0, 0.5)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    g.fillStyle = glow;
    g.fillRect(0, 0, S, S);
    // disc
    g.beginPath();
    g.arc(S / 2, S / 2, 40, 0, Math.PI * 2);
    g.fillStyle = accent;
    g.fill();
    g.lineWidth = 5;
    g.strokeStyle = '#10201e';
    g.stroke();
    // number
    g.fillStyle = '#062928';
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
      color: 0x2bd2d0,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      toneMapped: false,
      side: THREE.DoubleSide,
    });
    this.pathMain = new THREE.Mesh(new THREE.BufferGeometry(), this.pathMainMat);
    this.pathMain.renderOrder = 14;
    this.group.add(this.pathMain);

    this.pathReturnMat = new THREE.MeshBasicMaterial({
      color: 0xe0a744,
      transparent: true,
      opacity: 0.62,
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
      const accent = i === points.length - 1 ? AMBER : TEAL;
      const g = new THREE.Group();
      g.position.set(p.x, 0, p.z);

      const discGeo = new THREE.CircleGeometry(0.145, 28);
      const discMat = new THREE.MeshBasicMaterial({
        color: 0x0d2321,
        transparent: true,
        opacity: 0.92,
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
        color: accent,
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
