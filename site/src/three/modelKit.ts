import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const UP = new THREE.Vector3(0, 1, 0);
const ONE = new THREE.Vector3(1, 1, 1);
const _v = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _m = new THREE.Matrix4();

export function std(params: THREE.MeshStandardMaterialParameters): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial(params);
}

export function rbox(w: number, h: number, d: number, r = 0.02, seg = 1): RoundedBoxGeometry {
  const rr = Math.min(r, Math.min(w, h, d) * 0.45);
  return new RoundedBoxGeometry(w, h, d, seg, rr);
}

/** Re-project UVs from object-space coordinates so tiling textures do not stretch on scaled boxes. */
function worldUV(g: THREE.BufferGeometry, s: number) {
  const pos = g.attributes.position as THREE.BufferAttribute;
  const nor = g.attributes.normal as THREE.BufferAttribute;
  const uv = g.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const nx = Math.abs(nor.getX(i));
    const ny = Math.abs(nor.getY(i));
    const nz = Math.abs(nor.getZ(i));
    let u: number;
    let v: number;
    if (ny >= nx && ny >= nz) {
      u = pos.getX(i);
      v = pos.getZ(i);
    } else if (nx >= nz) {
      u = pos.getZ(i);
      v = pos.getY(i);
    } else {
      u = pos.getX(i);
      v = pos.getY(i);
    }
    uv.setXY(i, u * s, v * s);
  }
  uv.needsUpdate = true;
}

interface Bucket {
  mat: THREE.Material;
  cast: boolean;
  geos: THREE.BufferGeometry[];
}

/**
 * Collects static detail geometry, bakes transforms and merges everything that
 * shares a material into a single mesh. Keeps draw calls low while letting the
 * model carry hundreds of small parts (screws, pads, fins, SMD bits...).
 */
export class Batch {
  private buckets = new Map<string, Bucket>();

  constructor(private parent: THREE.Object3D) {}

  add(
    geo: THREE.BufferGeometry,
    mat: THREE.Material,
    x = 0,
    y = 0,
    z = 0,
    rx = 0,
    ry = 0,
    rz = 0,
    cast = true,
    receive = true,
  ): this {
    const keepColor = (mat as THREE.MeshStandardMaterial).vertexColors === true;
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    for (const name of Object.keys(g.attributes)) {
      if (name === 'position' || name === 'normal' || name === 'uv') continue;
      if (keepColor && name === 'color') continue;
      g.deleteAttribute(name);
    }
    g.morphAttributes = {};
    g.clearGroups();
    if (!g.attributes.normal) g.computeVertexNormals();
    if (!g.attributes.uv) {
      g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    }
    _e.set(rx, ry, rz, 'XYZ');
    _q.setFromEuler(_e);
    _v.set(x, y, z);
    _m.compose(_v, _q, ONE);
    g.applyMatrix4(_m);
    const uvScale = (mat.userData as { uvScale?: number }).uvScale;
    if (typeof uvScale === 'number') worldUV(g, uvScale);
    const key = `${mat.uuid}|${cast ? 1 : 0}|${receive ? 1 : 0}`;
    let b = this.buckets.get(key);
    if (!b) {
      b = { mat, cast, geos: [] };
      this.buckets.set(key, b);
    }
    b.geos.push(g);
    return this;
  }

  commit(): THREE.Mesh[] {
    const out: THREE.Mesh[] = [];
    for (const b of this.buckets.values()) {
      const merged = b.geos.length === 1 ? b.geos[0] : mergeGeometries(b.geos, false);
      if (!merged) {
        // Fallback: add unmerged (should not happen with the attribute filtering above)
        for (const g of b.geos) {
          const mesh = new THREE.Mesh(g, b.mat);
          mesh.castShadow = b.cast;
          mesh.receiveShadow = true;
          this.parent.add(mesh);
          out.push(mesh);
        }
        continue;
      }
      if (b.geos.length > 1) for (const g of b.geos) g.dispose();
      const mesh = new THREE.Mesh(merged, b.mat);
      mesh.castShadow = b.cast;
      mesh.receiveShadow = true;
      this.parent.add(mesh);
      out.push(mesh);
    }
    this.buckets.clear();
    return out;
  }
}

/** Bake an arbitrary transform into a fresh geometry (input geometry is consumed). */
export function placed(
  geo: THREE.BufferGeometry,
  x = 0,
  y = 0,
  z = 0,
  rx = 0,
  ry = 0,
  rz = 0,
): THREE.BufferGeometry {
  _e.set(rx, ry, rz, 'XYZ');
  _q.setFromEuler(_e);
  _v.set(x, y, z);
  _m.compose(_v, _q, ONE);
  geo.applyMatrix4(_m);
  return geo;
}

/** Orient a Y-aligned geometry (capsule/cylinder) along `dir` and move it to `center`. */
export function oriented(geo: THREE.BufferGeometry, center: THREE.Vector3, dir: THREE.Vector3): THREE.BufferGeometry {
  _q.setFromUnitVectors(UP, dir.clone().normalize());
  _m.compose(center, _q, ONE);
  geo.applyMatrix4(_m);
  return geo;
}

export function cylBetween(
  a: THREE.Vector3 | [number, number, number],
  b: THREE.Vector3 | [number, number, number],
  r: number,
  radial = 8,
  r2?: number,
): THREE.BufferGeometry {
  const va = Array.isArray(a) ? new THREE.Vector3(...a) : a;
  const vb = Array.isArray(b) ? new THREE.Vector3(...b) : b;
  const dir = vb.clone().sub(va);
  const len = dir.length();
  const g = new THREE.CylinderGeometry(r2 ?? r, r, len, radial);
  return oriented(g, va.clone().add(vb).multiplyScalar(0.5), dir);
}

export function tubeGeo(
  pts: [number, number, number][],
  r: number,
  tubular = 16,
  radial = 6,
  closed = false,
): THREE.TubeGeometry {
  return new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))),
    tubular,
    r,
    radial,
    closed,
  );
}

/** Add a vertex-colour attribute filled with one colour (for merged multi-colour wire meshes). */
export function tint(geo: THREE.BufferGeometry, hex: number): THREE.BufferGeometry {
  const c = new THREE.Color(hex);
  const n = geo.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    arr[i * 3] = c.r;
    arr[i * 3 + 1] = c.g;
    arr[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return geo;
}

export function tintedTube(pts: [number, number, number][], r: number, hex: number, tubular = 14, radial = 6): THREE.TubeGeometry {
  return tint(tubeGeo(pts, r, tubular, radial), hex) as THREE.TubeGeometry;
}

const BLADE_DARK = new THREE.Color(0x252b33);

/** One prop blade with twist, cone lift, slight sweep and a coloured tip (vertex colours). */
export function bladeGeometry(dir: number, accent: THREE.Color, len = 0.7): THREE.BufferGeometry {
  const thickness = 0.012;
  const shape = new THREE.Shape();
  shape.moveTo(0.06, 0.04);
  shape.bezierCurveTo(0.17, 0.075, 0.32, 0.084, 0.48, 0.07);
  shape.bezierCurveTo(0.58, 0.06, 0.65, 0.048, 0.7, 0.026);
  shape.quadraticCurveTo(0.724, 0.006, 0.704, -0.014);
  shape.bezierCurveTo(0.66, -0.04, 0.58, -0.066, 0.47, -0.07);
  shape.bezierCurveTo(0.33, -0.074, 0.18, -0.055, 0.06, -0.03);
  shape.quadraticCurveTo(0.045, 0.004, 0.06, 0.04);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.003,
    bevelSize: 0.005,
    bevelSegments: 2,
    curveSegments: 12,
  });
  geo.translate(0, 0, -thickness / 2);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const colors = new Float32Array(pos.count * 3);
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const t = THREE.MathUtils.clamp((x - 0.06) / (len - 0.06), 0, 1);
    const twist = dir * (0.64 - 0.42 * t);
    const zr = z * Math.cos(twist) - y * Math.sin(twist);
    const yr = z * Math.sin(twist) + y * Math.cos(twist);
    pos.setXYZ(i, x, yr + 0.032 * Math.pow(t, 1.8) + 0.006, zr + dir * 0.03 * t * t);
    const tipMix = THREE.MathUtils.smoothstep(t, 0.8, 0.9);
    c.copy(BLADE_DARK).lerp(accent, tipMix);
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return geo;
}

/** Standard material helpers */
export function carbonStd(map: THREE.Texture, rough: THREE.Texture): THREE.MeshStandardMaterial {
  const m = std({
    map,
    roughnessMap: rough,
    color: 0xffffff,
    roughness: 0.6,
    metalness: 0.34,
    envMapIntensity: 1.05,
  });
  (m.userData as { uvScale?: number }).uvScale = 2.3;
  return m;
}

export function metalStd(color: number, roughness: number, metalness = 0.9, extra: Partial<THREE.MeshStandardMaterialParameters> = {}) {
  return std({ color, roughness, metalness, envMapIntensity: 1.1, ...extra });
}

export function rubberStd(color = 0x0e1012) {
  return std({ color, roughness: 0.94, metalness: 0.02 });
}
