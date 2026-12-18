import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { PARTS } from '../data/parts';
import type { PartId } from '../data/types';
import {
  batteryLabelTexture,
  carbonTexture,
  pcbTexture,
} from './textures';

export interface PartRuntime {
  id: PartId;
  objects: THREE.Object3D[];
  anchor: THREE.Object3D;
  materials: THREE.MeshStandardMaterial[];
}

export interface ExplodeEntry {
  obj: THREE.Object3D;
  base: THREE.Vector3;
  dir: THREE.Vector3;
  dist: number;
}

export interface Rotor {
  group: THREE.Group;
  dir: number;
}

export interface DroneModel {
  root: THREE.Group;
  lift: THREE.Group;
  parts: Record<PartId, PartRuntime>;
  explode: ExplodeEntry[];
  rotors: Rotor[];
  ledMaterial: THREE.MeshStandardMaterial;
  pickables: THREE.Mesh[];
}

const UP = new THREE.Vector3(0, 1, 0);

const MOTORS: { x: number; z: number; spin: number }[] = [
  { x: 0.86, z: 0.86, spin: 1 },
  { x: -0.86, z: 0.86, spin: -1 },
  { x: -0.86, z: -0.86, spin: 1 },
  { x: 0.86, z: -0.86, spin: -1 },
];

function std(params: THREE.MeshStandardMaterialParameters): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial(params);
}

function add(
  parent: THREE.Object3D,
  geo: THREE.BufferGeometry,
  mat: THREE.Material,
  x = 0,
  y = 0,
  z = 0,
  rx = 0,
  ry = 0,
  rz = 0,
  shadow = true,
): THREE.Mesh {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.castShadow = shadow;
  m.receiveShadow = shadow;
  parent.add(m);
  return m;
}

function rbox(w: number, h: number, d: number, r = 0.03): RoundedBoxGeometry {
  return new RoundedBoxGeometry(w, h, d, 2, Math.min(r, Math.min(w, h, d) * 0.45));
}

function cylinderBetween(
  a: THREE.Vector3,
  b: THREE.Vector3,
  r: number,
  mat: THREE.Material,
  radial = 10,
  shadow = false,
): THREE.Mesh {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(r, r, len, radial);
  const m = new THREE.Mesh(geo, mat);
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(UP, dir.clone().normalize());
  m.castShadow = shadow;
  m.receiveShadow = shadow;
  return m;
}

function wire(points: [number, number, number][], r: number, mat: THREE.Material): THREE.Mesh {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  const geo = new THREE.TubeGeometry(curve, 20, r, 6, false);
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = false;
  m.receiveShadow = false;
  return m;
}

function bladeGeometry(dir: number, len: number): THREE.BufferGeometry {
  const thickness = 0.014;
  const shape = new THREE.Shape();
  shape.moveTo(0.055, 0.04);
  shape.bezierCurveTo(0.2, 0.085, len * 0.68, 0.075, len, 0.026);
  shape.quadraticCurveTo(len + 0.035, 0, len, -0.02);
  shape.bezierCurveTo(len * 0.68, -0.062, 0.2, -0.05, 0.055, -0.028);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.004,
    bevelSize: 0.006,
    bevelSegments: 2,
    curveSegments: 18,
  });
  geo.translate(0, 0, -thickness / 2);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const t = THREE.MathUtils.clamp((x - 0.055) / (len - 0.055), 0, 1);
    const twist = dir * (0.56 - 0.34 * t);
    const zr = z * Math.cos(twist) - y * Math.sin(twist);
    const yr = z * Math.sin(twist) + y * Math.cos(twist);
    pos.setXYZ(i, x, yr + 0.026 * t * t + 0.012, zr);
  }
  geo.computeVertexNormals();
  return geo;
}

function buildPropellerGeometry(dir: number): THREE.BufferGeometry[] {
  const blades: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 3; i++) {
    const g = bladeGeometry(dir, 0.68);
    g.rotateY(-dir * ((i * Math.PI * 2) / 3));
    blades.push(g);
  }
  return blades;
}

function collectMaterials(objects: THREE.Object3D[]): THREE.MeshStandardMaterial[] {
  const set = new Set<THREE.MeshStandardMaterial>();
  for (const o of objects) {
    o.traverse((c) => {
      const mesh = c as THREE.Mesh;
      if (!mesh.isMesh) return;
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const m of mats) {
        if ((m as THREE.MeshStandardMaterial).isMeshStandardMaterial) {
          set.add(m as THREE.MeshStandardMaterial);
        }
      }
    });
  }
  return [...set];
}

export function buildDrone(): DroneModel {
  const root = new THREE.Group();
  const lift = new THREE.Group();
  root.add(lift);

  const carbon = carbonTexture();
  const pcbFC = pcbTexture('FC · F7', '#123f45', '#d9b25c');
  const pcbESC = pcbTexture('ESC 4in1', '#102f36', '#d9b25c');
  const pcbVTX = pcbTexture('VTX 5.8G', '#1a2f45', '#d9b25c');

  // ---------- shared-ish materials (per part where highlight matters) ----------
  const frameCarbon = std({ map: carbon, color: 0xffffff, roughness: 0.5, metalness: 0.35 });
  const frameEdge = std({ color: 0x15181c, roughness: 0.6, metalness: 0.2 });
  const frameSteel = std({ color: 0x8b939c, roughness: 0.32, metalness: 0.85 });
  const frameSteelDark = std({ color: 0x3c4148, roughness: 0.4, metalness: 0.75 });
  const ledMaterial = std({
    color: 0xbdf8f2,
    emissive: 0x2ad4cc,
    emissiveIntensity: 1.25,
    roughness: 0.35,
    metalness: 0.1,
  });

  const partObjects: Record<PartId, THREE.Object3D[]> = {
    frame: [],
    motor: [],
    prop: [],
    battery: [],
    esc: [],
    fc: [],
    camera: [],
    vtx: [],
    receiver: [],
    gps: [],
    payload: [],
    buzzer: [],
  };

  const explode: ExplodeEntry[] = [];
  const explodeEntry = (obj: THREE.Object3D, dir: [number, number, number], dist: number) => {
    explode.push({
      obj,
      base: obj.position.clone(),
      dir: new THREE.Vector3(...dir).normalize(),
      dist,
    });
  };

  // =====================================================================
  // FRAME
  // =====================================================================
  const frameBase = new THREE.Group();
  const frameTop = new THREE.Group();
  lift.add(frameBase, frameTop);
  partObjects.frame.push(frameBase, frameTop);

  // bottom plate
  add(frameBase, rbox(0.98, 0.05, 1.5, 0.03), frameCarbon, 0, 0.105, 0);
  // arms
  for (const m of MOTORS) {
    const len = Math.hypot(m.x, m.z);
    const dx = m.x / len;
    const dz = m.z / len;
    const phi = Math.atan2(dz, dx);
    add(frameBase, rbox(1.06, 0.06, 0.17, 0.026), frameCarbon, dx * 0.72, 0.16, dz * 0.72, 0, -phi, 0);
    // motor pad
    add(frameBase, rbox(0.3, 0.05, 0.3, 0.03), frameCarbon, m.x, 0.165, m.z);
    // arm edge accent (thin anodized strip on the outer side)
    add(frameBase, rbox(0.5, 0.014, 0.03, 0.006), frameEdge, dx * 0.62, 0.193, dz * 0.62, 0, -phi, 0, false);
    // LED strip on top of arm
    const led = add(frameBase, new THREE.BoxGeometry(0.3, 0.016, 0.046), ledMaterial, dx * 0.5, 0.198, dz * 0.5, 0, -phi, 0, false);
    led.userData.partId = 'buzzer';
  }
  // standoffs between plates
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      add(frameBase, new THREE.CylinderGeometry(0.036, 0.036, 0.3, 14), frameSteel, sx * 0.35, 0.285, sz * 0.465);
      add(frameBase, new THREE.CylinderGeometry(0.048, 0.048, 0.03, 14), frameSteelDark, sx * 0.35, 0.145, sz * 0.465);
    }
  }
  // camera cage
  for (const sx of [-1, 1]) {
    add(frameBase, rbox(0.045, 0.32, 0.26, 0.018), frameCarbon, sx * 0.245, 0.29, 0.64);
  }
  add(frameBase, rbox(0.54, 0.045, 0.2, 0.02), frameCarbon, 0, 0.45, 0.64);

  // top plate
  add(frameTop, rbox(0.86, 0.05, 1.12, 0.03), frameCarbon, 0, 0.46, 0);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      add(frameTop, new THREE.CylinderGeometry(0.026, 0.026, 0.018, 12), frameSteel, sx * 0.39, 0.492, sz * 0.475, 0, 0, 0, false);
    }
  }
  explodeEntry(frameTop, [0, 1, 0], 0.42);

  // =====================================================================
  // MOTORS (×4)
  // =====================================================================
  const motorMatBase = std({ color: 0x2a2e34, roughness: 0.42, metalness: 0.7 });
  const motorMatBell = std({ color: 0x1c6d6c, roughness: 0.32, metalness: 0.65 });
  const motorMatCap = std({ color: 0x3a4048, roughness: 0.3, metalness: 0.8 });
  const motorMatCopper = std({ color: 0xc9783c, roughness: 0.35, metalness: 0.9 });
  const motorMatShaft = std({ color: 0xb8c0c8, roughness: 0.25, metalness: 0.9 });

  function buildMotor(): THREE.Group {
    const g = new THREE.Group();
    add(g, new THREE.CylinderGeometry(0.185, 0.185, 0.036, 26), motorMatBase, 0, 0.018, 0);
    // copper windings visible at bottom
    add(g, new THREE.CylinderGeometry(0.146, 0.15, 0.085, 22), motorMatCopper, 0, 0.082, 0);
    // bell
    add(g, new THREE.CylinderGeometry(0.2, 0.2, 0.125, 30), motorMatBell, 0, 0.19, 0);
    add(g, new THREE.CylinderGeometry(0.188, 0.2, 0.028, 30), motorMatCap, 0, 0.267, 0);
    // vents on bell (decorative dark slots)
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const s = add(
        g,
        new THREE.BoxGeometry(0.018, 0.062, 0.05),
        motorMatBase,
        Math.sin(a) * 0.2,
        0.19,
        Math.cos(a) * 0.2,
        0,
        a,
        0,
        false,
      );
      s.scale.set(1, 1, 1);
    }
    add(g, new THREE.CylinderGeometry(0.03, 0.03, 0.12, 12), motorMatShaft, 0, 0.335, 0);
    return g;
  }
  const motorTemplate = buildMotor();
  const motorGroups: THREE.Group[] = [];
  for (const m of MOTORS) {
    const g = motorTemplate.clone(true);
    g.position.set(m.x, 0.19, m.z);
    lift.add(g);
    motorGroups.push(g);
    partObjects.motor.push(g);
    const len = Math.hypot(m.x, m.z);
    explodeEntry(g, [m.x / len, 0.34, m.z / len], 0.58);
  }

  // =====================================================================
  // PROPELLERS (×4)
  // =====================================================================
  const propMatTeal = std({ color: 0x1b7a7b, roughness: 0.36, metalness: 0.12 });
  const propMatAmber = std({ color: 0xe39b30, roughness: 0.36, metalness: 0.12 });
  const propHubMat = std({ color: 0x23272c, roughness: 0.45, metalness: 0.5 });
  const propNutTeal = std({ color: 0x1aa3a1, roughness: 0.3, metalness: 0.6 });
  const propNutAmber = std({ color: 0xe8a63f, roughness: 0.3, metalness: 0.6 });

  const rotorGroups: Rotor[] = [];
  const propGroups: THREE.Group[] = [];
  for (const m of MOTORS) {
    const g = new THREE.Group();
    const mat = m.spin > 0 ? propMatAmber : propMatTeal;
    const nutMat = m.spin > 0 ? propNutAmber : propNutTeal;
    add(g, new THREE.CylinderGeometry(0.082, 0.088, 0.05, 20), propHubMat, 0, 0, 0);
    const blades = buildPropellerGeometry(m.spin);
    for (const bg of blades) add(g, bg, mat, 0, 0, 0, 0, 0, 0, true);
    add(g, new THREE.CylinderGeometry(0.062, 0.07, 0.04, 16), nutMat, 0, 0.045, 0);
    add(g, new THREE.CylinderGeometry(0.032, 0.046, 0.03, 12), nutMat, 0, 0.075, 0);
    g.position.set(m.x, 0.535, m.z);
    lift.add(g);
    rotorGroups.push({ group: g, dir: m.spin });
    propGroups.push(g);
    partObjects.prop.push(g);
    const len = Math.hypot(m.x, m.z);
    explodeEntry(g, [m.x / len, 0.96, m.z / len], 1.0);
  }

  // =====================================================================
  // BATTERY
  // =====================================================================
  const batteryGroup = new THREE.Group();
  lift.add(batteryGroup);
  partObjects.battery.push(batteryGroup);
  const batMat = std({ color: 0x16455a, roughness: 0.62, metalness: 0.08 });
  const batDark = std({ color: 0x14181c, roughness: 0.75, metalness: 0.1 });
  const batGold = std({ color: 0xd9b25c, roughness: 0.3, metalness: 0.9 });
  const batRed = std({ color: 0xb83a2c, roughness: 0.5, metalness: 0.2 });
  const batBlack = std({ color: 0x1a1c1f, roughness: 0.6, metalness: 0.2 });

  add(batteryGroup, rbox(0.78, 0.3, 1.32, 0.055), batMat, 0, 0.645, -0.14);
  // printed label on top
  const label = add(
    batteryGroup,
    new THREE.PlaneGeometry(0.66, 0.88),
    std({ map: batteryLabelTexture(), roughness: 0.55, metalness: 0.05 }),
    0,
    0.797,
    -0.14,
    -Math.PI / 2,
    0,
    0,
    false,
  );
  label.receiveShadow = false;
  // straps
  for (const sz of [-0.44, 0.14]) {
    add(batteryGroup, rbox(0.82, 0.018, 0.075, 0.008), batDark, 0, 0.807, -0.14 + sz, 0, 0, 0, false);
    for (const sx of [-1, 1]) {
      add(batteryGroup, rbox(0.018, 0.3, 0.075, 0.008), batDark, sx * 0.398, 0.645, -0.14 + sz, 0, 0, 0, false);
    }
  }
  // lead wires + XT60 plug at the rear
  batteryGroup.add(wire([[0.08, 0.66, -0.8], [0.1, 0.62, -0.9], [0.06, 0.6, -0.98]], 0.022, batRed));
  batteryGroup.add(wire([[0.02, 0.66, -0.8], [-0.02, 0.62, -0.9], [0.0, 0.6, -0.98]], 0.022, batBlack));
  add(batteryGroup, rbox(0.13, 0.11, 0.2, 0.025), std({ color: 0xe2a72e, roughness: 0.5, metalness: 0.1 }), 0.03, 0.595, -1.03);
  add(batteryGroup, new THREE.BoxGeometry(0.04, 0.04, 0.03), batGold, 0.0, 0.6, -1.13, 0, 0, 0, false);
  add(batteryGroup, new THREE.BoxGeometry(0.04, 0.04, 0.03), batGold, 0.06, 0.6, -1.13, 0, 0, 0, false);
  explodeEntry(batteryGroup, [0, 1, -0.1], 1.6);

  // =====================================================================
  // ESC (4-in-1)
  // =====================================================================
  const escGroup = new THREE.Group();
  lift.add(escGroup);
  partObjects.esc.push(escGroup);
  const escBoardMat = std({ map: pcbESC, color: 0xffffff, roughness: 0.45, metalness: 0.25 });
  const escChipMat = std({ color: 0x15181c, roughness: 0.4, metalness: 0.3 });
  const escCapMat = std({ color: 0x2d3340, roughness: 0.35, metalness: 0.55 });
  const escCapTop = std({ color: 0xb9c2cc, roughness: 0.25, metalness: 0.9 });
  const escGold = std({ color: 0xd9b25c, roughness: 0.3, metalness: 0.9 });
  const escWireR = std({ color: 0xb34a36, roughness: 0.55, metalness: 0.1 });

  add(escGroup, rbox(0.66, 0.04, 0.66, 0.012), escBoardMat, 0, 0.245, 0);
  // mosfets
  for (const [x, z] of [
    [-0.2, 0.2],
    [0.2, 0.2],
    [-0.2, -0.2],
    [0.2, -0.2],
  ]) {
    add(escGroup, new THREE.BoxGeometry(0.085, 0.022, 0.1), escChipMat, x, 0.276, z, 0, 0, 0, false);
  }
  // capacitors at rear corners
  for (const x of [-0.2, 0.2]) {
    add(escGroup, new THREE.CylinderGeometry(0.048, 0.048, 0.11, 16), escCapMat, x, 0.31, -0.3);
    add(escGroup, new THREE.CylinderGeometry(0.043, 0.043, 0.012, 16), escCapTop, x, 0.371, -0.3, 0, 0, 0, false);
  }
  // motor phase pads + short wire stubs
  for (const m of MOTORS) {
    const sx = Math.sign(m.x);
    const sz = Math.sign(m.z);
    const pad = add(escGroup, new THREE.BoxGeometry(0.1, 0.016, 0.1), escGold, sx * 0.23, 0.27, sz * 0.23, 0, 0, 0, false);
    pad.receiveShadow = false;
    for (let i = 0; i < 3; i++) {
      const off = (i - 1) * 0.035;
      escGroup.add(
        wire(
          [
            [sx * 0.26, 0.26, sz * 0.26 + off],
            [sx * 0.34, 0.3, sz * 0.36 + off],
            [sx * 0.42, 0.34, sz * 0.42 + off],
          ],
          0.011,
          i === 1 ? escWireR : escChipMat,
        ),
      );
    }
  }
  // power input pads at front? battery leads come to the rear edge
  add(escGroup, new THREE.BoxGeometry(0.2, 0.02, 0.07), escGold, 0, 0.272, 0.25, 0, 0, 0, false);
  explodeEntry(escGroup, [0, -1, 0], 0.7);

  // =====================================================================
  // FLIGHT CONTROLLER
  // =====================================================================
  const fcGroup = new THREE.Group();
  lift.add(fcGroup);
  partObjects.fc.push(fcGroup);
  const fcBoardMat = std({ map: pcbFC, color: 0xffffff, roughness: 0.45, metalness: 0.25 });
  const fcChipMat = std({ color: 0x14171b, roughness: 0.38, metalness: 0.4 });
  const fcShieldMat = std({ color: 0xaab3bd, roughness: 0.3, metalness: 0.85 });
  const fcGummie = std({ color: 0xd98b20, roughness: 0.8, metalness: 0.05 });
  const fcGold = std({ color: 0xd9b25c, roughness: 0.3, metalness: 0.9 });

  add(fcGroup, rbox(0.56, 0.04, 0.56, 0.012), fcBoardMat, 0, 0.335, 0);
  // gummies under FC
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      add(fcGroup, new THREE.CylinderGeometry(0.036, 0.036, 0.07, 12), fcGummie, sx * 0.2, 0.297, sz * 0.2, 0, 0, 0, false);
    }
  }
  // MCU (the "brain" chip)
  add(fcGroup, new THREE.BoxGeometry(0.125, 0.028, 0.125), fcChipMat, -0.08, 0.369, -0.05);
  add(fcGroup, new THREE.BoxGeometry(0.07, 0.006, 0.07), fcShieldMat, -0.08, 0.386, -0.05, 0, 0, 0, false);
  // IMU
  add(fcGroup, new THREE.BoxGeometry(0.075, 0.026, 0.075), fcChipMat, 0.12, 0.368, -0.11);
  add(fcGroup, new THREE.BoxGeometry(0.05, 0.006, 0.05), fcGold, 0.12, 0.383, -0.11, 0, 0, 0, false);
  // barometer
  add(fcGroup, new THREE.BoxGeometry(0.06, 0.022, 0.05), fcChipMat, 0.14, 0.366, 0.1, 0, 0, 0, false);
  // pin header row
  add(fcGroup, new THREE.BoxGeometry(0.32, 0.035, 0.055), fcChipMat, 0, 0.372, 0.21);
  for (let i = 0; i < 7; i++) {
    add(fcGroup, new THREE.BoxGeometry(0.014, 0.07, 0.014), fcGold, -0.13 + i * 0.043, 0.39, 0.21, 0, 0, 0, false);
  }
  // USB-C
  add(fcGroup, rbox(0.13, 0.055, 0.09, 0.02), fcShieldMat, 0, 0.34, 0.305);
  explodeEntry(fcGroup, [0, 1, 0], 0.9);

  // =====================================================================
  // FPV CAMERA
  // =====================================================================
  const cameraGroup = new THREE.Group();
  lift.add(cameraGroup);
  partObjects.camera.push(cameraGroup);
  const camBodyMat = std({ color: 0x24282e, roughness: 0.45, metalness: 0.35 });
  const camLensMat = std({ color: 0x0b1a2c, roughness: 0.08, metalness: 0.6, emissive: 0x123a6b, emissiveIntensity: 0.35 });
  const camRingMat = std({ color: 0x1a7a78, roughness: 0.3, metalness: 0.6 });
  const camGlassMat = std({ color: 0x05070a, roughness: 0.1, metalness: 0.4 });

  const camTilt = new THREE.Group();
  camTilt.position.set(0, 0.305, 0.66);
  camTilt.rotation.x = -0.24;
  cameraGroup.add(camTilt);
  add(camTilt, rbox(0.3, 0.28, 0.24, 0.035), camBodyMat, 0, 0, 0);
  add(camTilt, new THREE.CylinderGeometry(0.105, 0.105, 0.05, 24), camRingMat, 0, 0.005, 0.13, Math.PI / 2, 0, 0);
  add(camTilt, new THREE.CylinderGeometry(0.088, 0.092, 0.075, 24), camLensMat, 0, 0.005, 0.165, Math.PI / 2, 0, 0);
  add(camTilt, new THREE.CylinderGeometry(0.06, 0.06, 0.01, 20), camGlassMat, 0, 0.005, 0.205, Math.PI / 2, 0, 0, false);
  add(camTilt, new THREE.BoxGeometry(0.2, 0.05, 0.02), camBodyMat, 0, -0.1, 0.125);
  explodeEntry(cameraGroup, [0, 0.1, 1], 0.92);

  // =====================================================================
  // VTX + ANTENNA
  // =====================================================================
  const vtxGroup = new THREE.Group();
  lift.add(vtxGroup);
  partObjects.vtx.push(vtxGroup);
  const vtxBoardMat = std({ map: pcbVTX, color: 0xffffff, roughness: 0.45, metalness: 0.3 });
  const vtxHeatsink = std({ color: 0x9aa3ad, roughness: 0.32, metalness: 0.85 });
  const vtxChip = std({ color: 0x15181c, roughness: 0.4, metalness: 0.35 });
  const vtxStem = std({ color: 0x1c6d6c, roughness: 0.4, metalness: 0.4 });
  const vtxCap = std({ color: 0x1d7f7e, roughness: 0.32, metalness: 0.3 });

  add(vtxGroup, rbox(0.34, 0.035, 0.42, 0.012), vtxBoardMat, 0, 0.3, -0.62);
  add(vtxGroup, new THREE.BoxGeometry(0.2, 0.035, 0.26), vtxHeatsink, 0, 0.335, -0.62);
  for (let i = 0; i < 5; i++) {
    add(vtxGroup, new THREE.BoxGeometry(0.012, 0.055, 0.26), vtxHeatsink, -0.08 + i * 0.04, 0.345, -0.62, 0, 0, 0, false);
  }
  add(vtxGroup, new THREE.BoxGeometry(0.09, 0.02, 0.09), vtxChip, 0.1, 0.33, -0.44, 0, 0, 0, false);
  // SMA connector + antenna stem
  add(vtxGroup, new THREE.CylinderGeometry(0.035, 0.035, 0.06, 14), vtxHeatsink, 0, 0.36, -0.85, Math.PI / 2, 0, 0);
  const antBase = new THREE.Vector3(0, 0.4, -0.87);
  const antMid = new THREE.Vector3(0, 0.72, -1.0);
  const antTip = new THREE.Vector3(0, 1.0, -1.12);
  vtxGroup.add(cylinderBetween(antBase, antMid, 0.024, vtxStem, 10, true));
  vtxGroup.add(cylinderBetween(antMid, antTip, 0.024, vtxStem, 10, true));
  const capDir = new THREE.Vector3().subVectors(antTip, antMid).normalize();
  const cap = add(vtxGroup, new THREE.CapsuleGeometry(0.075, 0.16, 6, 16), vtxCap, 0, 0, 0);
  cap.position.copy(antMid).addScaledVector(capDir, 0.26);
  cap.quaternion.setFromUnitVectors(UP, capDir);
  explodeEntry(vtxGroup, [0, 0.1, -1], 0.95);

  // =====================================================================
  // RC RECEIVER
  // =====================================================================
  const rxGroup = new THREE.Group();
  lift.add(rxGroup);
  partObjects.receiver.push(rxGroup);
  const rxBoardMat = std({ color: 0x143c44, roughness: 0.5, metalness: 0.25 });
  const rxChip = std({ color: 0x171a1e, roughness: 0.4, metalness: 0.35 });
  const rxShield = std({ color: 0xb2bbc4, roughness: 0.3, metalness: 0.85 });
  const rxAnt = std({ color: 0x22262b, roughness: 0.6, metalness: 0.2 });
  const rxAntTip = std({ color: 0x1aa3a1, roughness: 0.4, metalness: 0.2 });

  add(rxGroup, rbox(0.24, 0.03, 0.18, 0.01), rxBoardMat, 0, 0.255, 0);
  add(rxGroup, new THREE.BoxGeometry(0.085, 0.02, 0.085), rxChip, -0.03, 0.28, 0, 0, 0, 0, false);
  add(rxGroup, new THREE.BoxGeometry(0.055, 0.012, 0.055), rxShield, -0.03, 0.295, 0, 0, 0, 0, false);
  const antA1 = new THREE.Vector3(0.1, 0.27, 0.07);
  const antA2 = new THREE.Vector3(0.33, 0.32, 0.16);
  const antB1 = new THREE.Vector3(0.1, 0.27, -0.06);
  const antB2 = new THREE.Vector3(0.28, 0.52, -0.2);
  rxGroup.add(cylinderBetween(antA1, antA2, 0.011, rxAnt, 8));
  rxGroup.add(cylinderBetween(antB1, antB2, 0.011, rxAnt, 8));
  rxGroup.add(cylinderBetween(new THREE.Vector3().lerpVectors(antA1, antA2, 0.82), antA2, 0.019, rxAntTip, 8));
  rxGroup.add(cylinderBetween(new THREE.Vector3().lerpVectors(antB1, antB2, 0.82), antB2, 0.019, rxAntTip, 8));
  rxGroup.position.set(-0.38, 0, -0.58);
  explodeEntry(rxGroup, [-0.8, 0.15, -0.7], 0.72);

  // =====================================================================
  // GNSS MODULE
  // =====================================================================
  const gpsGroup = new THREE.Group();
  lift.add(gpsGroup);
  partObjects.gps.push(gpsGroup);
  const gpsCarbon = std({ map: carbon, color: 0xffffff, roughness: 0.55, metalness: 0.3 });
  const gpsMast = std({ color: 0x2a2e34, roughness: 0.5, metalness: 0.45 });
  const gpsBody = std({ color: 0x22262b, roughness: 0.5, metalness: 0.25 });
  const gpsCeramic = std({ color: 0xd8d1c2, roughness: 0.6, metalness: 0.05 });
  const gpsAccent = std({ color: 0xe59b32, roughness: 0.4, metalness: 0.4 });

  add(gpsGroup, rbox(0.16, 0.04, 0.24, 0.02), gpsCarbon, 0, 0.47, -0.59);
  add(gpsGroup, new THREE.CylinderGeometry(0.024, 0.024, 0.5, 12), gpsMast, 0, 0.73, -0.66);
  add(gpsGroup, new THREE.CylinderGeometry(0.04, 0.04, 0.07, 14), gpsMast, 0, 0.99, -0.66);
  add(gpsGroup, new THREE.CylinderGeometry(0.175, 0.175, 0.085, 28), gpsBody, 0, 1.06, -0.66);
  add(gpsGroup, new THREE.CylinderGeometry(0.125, 0.125, 0.012, 28), gpsCeramic, 0, 1.108, -0.66, 0, 0, 0, false);
  add(gpsGroup, new THREE.CylinderGeometry(0.04, 0.04, 0.016, 16), gpsAccent, 0.0, 1.118, -0.66, 0, 0, 0, false);
  explodeEntry(gpsGroup, [0, 1, -0.25], 1.0);

  // =====================================================================
  // PAYLOAD: ACTION CAMERA
  // =====================================================================
  const payloadGroup = new THREE.Group();
  lift.add(payloadGroup);
  partObjects.payload.push(payloadGroup);
  const camActionBody = std({ color: 0x2a2d31, roughness: 0.45, metalness: 0.45 });
  const camActionDark = std({ color: 0x15171a, roughness: 0.55, metalness: 0.3 });
  const camActionAccent = std({ color: 0xe59b32, roughness: 0.4, metalness: 0.35 });
  const camActionLens = std({ color: 0x0a1a2e, roughness: 0.08, metalness: 0.65, emissive: 0x12365f, emissiveIntensity: 0.4 });
  const camActionTpu = std({ color: 0x2b2f34, roughness: 0.85, metalness: 0.05 });

  const payloadTilt = new THREE.Group();
  payloadTilt.position.set(0, 0.72, 0.78);
  payloadTilt.rotation.x = -0.12;
  payloadGroup.add(payloadTilt);
  add(payloadTilt, rbox(0.52, 0.36, 0.3, 0.045), camActionBody, 0, 0, 0);
  add(payloadTilt, rbox(0.3, 0.24, 0.02, 0.03), camActionDark, -0.06, 0, -0.152);
  add(payloadTilt, new THREE.BoxGeometry(0.2, 0.03, 0.02), camActionAccent, -0.06, 0.14, -0.16, 0, 0, 0, false);
  // lens
  add(payloadTilt, new THREE.CylinderGeometry(0.105, 0.11, 0.07, 24), camActionDark, 0.12, 0.01, 0.16, Math.PI / 2, 0, 0);
  add(payloadTilt, new THREE.CylinderGeometry(0.082, 0.082, 0.075, 24), camActionLens, 0.12, 0.01, 0.185, Math.PI / 2, 0, 0);
  add(payloadTilt, new THREE.CylinderGeometry(0.056, 0.056, 0.01, 18), camActionDark, 0.12, 0.01, 0.226, Math.PI / 2, 0, 0, false);
  // mount
  add(payloadGroup, rbox(0.22, 0.08, 0.22, 0.02), camActionTpu, 0, 0.53, 0.76);
  add(payloadGroup, rbox(0.08, 0.16, 0.08, 0.02), camActionTpu, -0.18, 0.56, 0.68);
  add(payloadGroup, rbox(0.08, 0.16, 0.08, 0.02), camActionTpu, 0.18, 0.56, 0.68);
  explodeEntry(payloadGroup, [0.22, 0.95, 0.4], 1.12);

  // =====================================================================
  // BUZZER
  // =====================================================================
  const buzzerGroup = new THREE.Group();
  lift.add(buzzerGroup);
  partObjects.buzzer.push(buzzerGroup);
  const buzzerBody = std({ color: 0x1b1e22, roughness: 0.5, metalness: 0.25 });
  const buzzerTop = std({ color: 0x0b0c0e, roughness: 0.4, metalness: 0.3 });
  add(buzzerGroup, new THREE.CylinderGeometry(0.062, 0.062, 0.09, 18), buzzerBody, 0.52, 0.235, -0.52);
  add(buzzerGroup, new THREE.CylinderGeometry(0.05, 0.05, 0.012, 18), buzzerTop, 0.52, 0.285, -0.52, 0, 0, 0, false);
  add(buzzerGroup, new THREE.CylinderGeometry(0.016, 0.016, 0.014, 10), std({ color: 0x000000, roughness: 0.6 }), 0.52, 0.294, -0.52, 0, 0, 0, false);
  explodeEntry(buzzerGroup, [0.2, -0.2, -1], 0.5);

  // =====================================================================
  // ASSEMBLE PART RUNTIMES + ANCHORS + PICKABLE MESHES
  // =====================================================================
  root.updateMatrixWorld(true);

  const parts = {} as Record<PartId, PartRuntime>;
  const pickSet = new Set<THREE.Mesh>();
  (Object.keys(partObjects) as PartId[]).forEach((id) => {
    const objs = partObjects[id];
    objs.forEach((o) => {
      o.traverse((c) => {
        const mesh = c as THREE.Mesh;
        if (mesh.isMesh) {
          mesh.userData.partId = id;
          pickSet.add(mesh);
        }
      });
    });
    // The frame also contains the LED strips that belong to buzzer: keep frame part id on them
    const materials = collectMaterials(objs);
    if (id === 'buzzer') materials.push(ledMaterial);
    materials.forEach((m) => {
      m.userData.baseEmissive = m.emissive.getHex();
      m.userData.baseEmissiveIntensity = m.emissiveIntensity ?? 1;
    });
    const anchor = new THREE.Object3D();
    root.add(anchor);
    parts[id] = { id, objects: objs, anchor, materials };
  });

  // Anchors are given in assembled world coordinates. Attach each one to the
  // primary object of its part so it follows explode / sim motion.
  const anchorHosts: Record<PartId, THREE.Object3D> = {
    frame: frameBase,
    motor: motorGroups[0],
    prop: propGroups[1],
    battery: batteryGroup,
    esc: escGroup,
    fc: fcGroup,
    camera: cameraGroup,
    vtx: vtxGroup,
    receiver: rxGroup,
    gps: gpsGroup,
    payload: payloadGroup,
    buzzer: buzzerGroup,
  };
  (Object.keys(parts) as PartId[]).forEach((id) => {
    const a = PARTS[id].anchor;
    const host = anchorHosts[id];
    const anchor = parts[id].anchor;
    const worldPos = new THREE.Vector3(...a);
    const hostWorld = new THREE.Vector3();
    host.getWorldPosition(hostWorld);
    root.remove(anchor);
    host.add(anchor);
    anchor.position.copy(worldPos.sub(hostWorld));
  });

  // fix LED strip pick id (they sit inside frameBase but represent the buzzer part)
  frameBase.traverse((c) => {
    const mesh = c as THREE.Mesh;
    if (mesh.isMesh && mesh.material === ledMaterial) mesh.userData.partId = 'buzzer';
  });

  return {
    root,
    lift,
    parts,
    explode,
    rotors: rotorGroups,
    ledMaterial,
    pickables: [...pickSet],
  };
}
