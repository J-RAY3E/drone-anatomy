import * as THREE from 'three';
import { PARTS, PART_ORDER } from '../data/parts';
import type { PartId } from '../data/types';
import {
  Batch,
  UP,
  bladeGeometry,
  carbonStd,
  cylBetween,
  metalStd,
  oriented,
  placed,
  rbox,
  rubberStd,
  std,
  tintedTube,
  tubeGeo,
} from './modelKit';
import {
  batteryLabelTexture,
  batterySideTexture,
  batteryWrapTexture,
  carbonRoughnessTexture,
  carbonTexture,
  gpsPatchTexture,
  lensTexture,
  pcbTexture,
  screenTexture,
  strapTexture,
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

const MOTORS: { x: number; z: number; spin: number }[] = [
  { x: 0.86, z: 0.86, spin: 1 },
  { x: -0.86, z: 0.86, spin: -1 },
  { x: -0.86, z: -0.86, spin: 1 },
  { x: 0.86, z: -0.86, spin: -1 },
];

/**
 * Anchor tweaks (assembled world coordinates) for the parts whose geometry was
 * repositioned slightly so the callout dot lands on the actual part. All other
 * parts use PARTS[id].anchor unchanged.
 */
const ANCHOR_OVERRIDES: Partial<Record<PartId, [number, number, number]>> = {
  buzzer: [0.52, 0.28, -0.52],
  gps: [0, 1.07, -0.69],
  vtx: [0, 0.86, -1.055],
};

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

  // ---------- shared procedural textures ----------
  const texCarbon = carbonTexture();
  const texCarbonRough = carbonRoughnessTexture();
  const texWrap = batteryWrapTexture();
  const texStrap = strapTexture();
  texStrap.repeat.set(2, 1);
  const texBatLabel = batteryLabelTexture();
  const texBatSide = batterySideTexture();
  const texLens = lensTexture();
  const texScreen = screenTexture();
  const texGps = gpsPatchTexture();
  const texPcbFc = pcbTexture('FC · F7', '#131a20', '#c9a24a');
  const texPcbEsc = pcbTexture('ESC 4in1', '#10191b', '#c9a24a');
  const texPcbVtx = pcbTexture('VTX 5.8G', '#141822', '#c9a24a');
  const texPcbRx = pcbTexture('ELRS 2.4', '#15191d', '#c9a24a');

  const ledMaterial = std({
    color: 0xd9fbf7,
    emissive: 0x2ad4cc,
    emissiveIntensity: 1.25,
    roughness: 0.3,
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

  const frameCarbon = carbonStd(texCarbon, texCarbonRough);
  const frameEdge = std({ color: 0x3b414a, roughness: 0.44, metalness: 0.6 });
  const frameAlu = std({ color: 0x262b32, roughness: 0.34, metalness: 0.9 });
  const frameSteel = metalStd(0xb6bec7, 0.26);
  const frameSteelDark = metalStd(0x3b4047, 0.36);
  const frameRubber = rubberStd(0x0e1012);
  const frameSocket = std({ color: 0x040506, roughness: 0.8, metalness: 0.2 });

  const fb = new Batch(frameBase);
  const ledB = new Batch(frameBase);
  const ft = new Batch(frameTop);

  // --- bottom plate + laminated edges
  fb.add(rbox(0.9, 0.046, 1.42, 0.03, 2), frameCarbon, 0, 0.103, 0);
  for (const sx of [-1, 1]) fb.add(rbox(0.012, 0.03, 1.3, 0.005), frameEdge, sx * 0.449, 0.103, 0);
  for (const sz of [-1, 1]) fb.add(rbox(0.8, 0.03, 0.012, 0.005), frameEdge, 0, 0.103, sz * 0.709);
  // rubber landing pads under the plate
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      fb.add(rbox(0.11, 0.014, 0.07, 0.006), frameRubber, sx * 0.3, 0.077, sz * 0.52, 0, 0, 0, false);
    }
  }
  // battery pad visible strips at plate sides
  fb.add(rbox(0.86, 0.008, 0.06, 0.003), frameRubber, 0, 0.13, 0, 0, 0, 0, false);

  // --- arms
  for (const m of MOTORS) {
    const len = Math.hypot(m.x, m.z);
    const dx = m.x / len;
    const dz = m.z / len;
    const phi = Math.atan2(dz, dx);
    // main carbon beam
    fb.add(rbox(1.04, 0.05, 0.16, 0.022), frameCarbon, dx * 0.7, 0.145, dz * 0.7, 0, -phi, 0);
    // raised chamfered spine
    fb.add(rbox(0.94, 0.016, 0.1, 0.008), frameCarbon, dx * 0.7, 0.174, dz * 0.7, 0, -phi, 0);
    // laminated side strips
    for (const side of [-1, 1]) {
      const px = -dz * side * 0.082;
      const pz = dx * side * 0.082;
      fb.add(rbox(0.96, 0.022, 0.01, 0.004), frameEdge, dx * 0.7 + px, 0.146, dz * 0.7 + pz, 0, -phi, 0);
    }
    // motor pad with machined top disc
    fb.add(rbox(0.3, 0.044, 0.3, 0.055), frameCarbon, m.x, 0.158, m.z);
    fb.add(new THREE.CylinderGeometry(0.148, 0.154, 0.014, 28), frameEdge, m.x, 0.186, m.z);
    // 4 motor mounting bolts
    for (let k = 0; k < 4; k++) {
      const a = Math.PI / 4 + (k * Math.PI) / 2;
      const bx = m.x + Math.sin(a) * 0.114;
      const bz = m.z + Math.cos(a) * 0.114;
      fb.add(new THREE.CylinderGeometry(0.019, 0.019, 0.012, 8), frameSteel, bx, 0.197, bz);
      fb.add(new THREE.CylinderGeometry(0.0085, 0.0085, 0.008, 6), frameSocket, bx, 0.205, bz, 0, 0, 0, false);
    }
    // LED housing on the arm (diffuser added to the LED batch below)
    fb.add(rbox(0.27, 0.022, 0.06, 0.01), frameSteelDark, dx * 0.52, 0.187, dz * 0.52, 0, -phi, 0);
    ledB.add(
      new THREE.BoxGeometry(0.225, 0.012, 0.034),
      ledMaterial,
      dx * 0.52,
      0.2,
      dz * 0.52,
      0,
      -phi,
      0,
      false,
      false,
    );
  }

  // --- standoffs between plates (hex ends + machined rings + bolt heads)
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const x = sx * 0.35;
      const z = sz * 0.465;
      fb.add(new THREE.CylinderGeometry(0.028, 0.028, 0.24, 14), frameAlu, x, 0.285, z);
      fb.add(new THREE.CylinderGeometry(0.043, 0.043, 0.042, 6), frameAlu, x, 0.147, z);
      fb.add(new THREE.CylinderGeometry(0.043, 0.043, 0.042, 6), frameAlu, x, 0.416, z);
      fb.add(new THREE.CylinderGeometry(0.034, 0.034, 0.008, 14), frameSteel, x, 0.215, z, 0, 0, 0, false);
      fb.add(new THREE.CylinderGeometry(0.034, 0.034, 0.008, 14), frameSteel, x, 0.35, z, 0, 0, 0, false);
      fb.add(new THREE.CylinderGeometry(0.026, 0.026, 0.016, 6), frameSteelDark, x, 0.072, z);
    }
  }

  // --- camera cage
  for (const sx of [-1, 1]) {
    fb.add(rbox(0.042, 0.32, 0.24, 0.02), frameCarbon, sx * 0.248, 0.295, 0.635);
    fb.add(rbox(0.16, 0.036, 0.12, 0.015), frameCarbon, sx * 0.22, 0.142, 0.61);
    // camera pivot bolt on the outer cage face
    const bx = sx * 0.272;
    fb.add(new THREE.CylinderGeometry(0.031, 0.031, 0.016, 14), frameSteel, bx, 0.305, 0.655, 0, 0, Math.PI / 2);
    fb.add(
      new THREE.CylinderGeometry(0.013, 0.013, 0.008, 6),
      frameSocket,
      bx + sx * 0.009,
      0.305,
      0.655,
      0,
      0,
      Math.PI / 2,
      false,
    );
  }
  fb.add(rbox(0.54, 0.042, 0.2, 0.02), frameCarbon, 0, 0.452, 0.635);
  fb.add(rbox(0.44, 0.012, 0.14, 0.005), frameEdge, 0, 0.476, 0.635);
  fb.add(rbox(0.42, 0.032, 0.045, 0.012), frameCarbon, 0, 0.15, 0.727);

  // --- top plate with battery pad, front tab and rear tail for the GPS mast
  ft.add(rbox(0.86, 0.044, 1.1, 0.03, 2), frameCarbon, 0, 0.46, 0);
  for (const sx of [-1, 1]) ft.add(rbox(0.014, 0.03, 1.02, 0.005), frameEdge, sx * 0.428, 0.46, 0);
  for (const sz of [-1, 1]) ft.add(rbox(0.79, 0.03, 0.014, 0.005), frameEdge, 0, 0.46, sz * 0.548);
  ft.add(rbox(0.34, 0.036, 0.1, 0.015), frameCarbon, 0, 0.456, 0.585);
  ft.add(rbox(0.5, 0.032, 0.36, 0.02), frameCarbon, 0, 0.457, -0.66);
  for (const sx of [-1, 1]) ft.add(rbox(0.012, 0.026, 0.34, 0.005), frameEdge, sx * 0.251, 0.457, -0.66);
  ft.add(rbox(0.66, 0.012, 0.94, 0.006), frameRubber, 0, 0.487, -0.1, 0, 0, 0, false);
  // socket-head screws on the top plate
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const x = sx * 0.35;
      const z = sz * 0.465;
      ft.add(new THREE.CylinderGeometry(0.036, 0.036, 0.008, 16), frameSteelDark, x, 0.484, z);
      ft.add(new THREE.CylinderGeometry(0.024, 0.024, 0.012, 14), frameSteel, x, 0.492, z);
      ft.add(new THREE.CylinderGeometry(0.0125, 0.0125, 0.006, 6), frameSocket, x, 0.499, z, 0, 0, 0, false);
    }
  }
  fb.commit();
  ledB.commit();
  ft.commit();
  explodeEntry(frameTop, [0, 1, 0], 0.42);

  // =====================================================================
  // MOTORS (×4)
  // =====================================================================
  const motorBase = std({ color: 0x24282e, roughness: 0.38, metalness: 0.88, envMapIntensity: 1.05 });
  const motorBell = std({ color: 0x343a42, roughness: 0.27, metalness: 0.92, envMapIntensity: 1.2 });
  const motorAccent = std({ color: 0xdd9a34, roughness: 0.3, metalness: 0.85, envMapIntensity: 1.15 });
  const motorCopper = std({ color: 0xc87a38, roughness: 0.3, metalness: 0.95, envMapIntensity: 1.2 });
  const motorShaft = std({ color: 0xc4ccd4, roughness: 0.2, metalness: 0.96, envMapIntensity: 1.3 });
  const motorVent = std({ color: 0x07080a, roughness: 0.7, metalness: 0.3 });
  const motorWireDark = std({ color: 0x17191d, roughness: 0.55, metalness: 0.1 });
  const motorWireRed = std({ color: 0xa8392c, roughness: 0.52, metalness: 0.1 });

  function buildMotorTemplate(): THREE.Group {
    const g = new THREE.Group();
    const b = new Batch(g);
    // base + lower step
    b.add(new THREE.CylinderGeometry(0.186, 0.192, 0.032, 28), motorBase, 0, 0.016, 0);
    b.add(new THREE.CylinderGeometry(0.172, 0.186, 0.014, 28), motorBase, 0, 0.039, 0);
    // copper stator windings (visible in the gap below the bell)
    b.add(new THREE.CylinderGeometry(0.148, 0.148, 0.074, 24), motorCopper, 0, 0.082, 0);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      b.add(
        new THREE.CylinderGeometry(0.02, 0.024, 0.07, 8),
        motorCopper,
        Math.sin(a) * 0.15,
        0.082,
        Math.cos(a) * 0.15,
        0,
        0,
        0,
        false,
      );
    }
    // amber anodized lower lip of the bell
    b.add(new THREE.CylinderGeometry(0.203, 0.203, 0.016, 36), motorAccent, 0, 0.128, 0);
    // bell body + chamfer + top cap
    b.add(new THREE.CylinderGeometry(0.2, 0.2, 0.132, 36), motorBell, 0, 0.2, 0);
    b.add(new THREE.CylinderGeometry(0.174, 0.2, 0.03, 36), motorBell, 0, 0.281, 0);
    b.add(new THREE.CylinderGeometry(0.168, 0.168, 0.014, 36), motorBell, 0, 0.302, 0);
    // vent slots around the bell
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + 0.15;
      b.add(
        new THREE.BoxGeometry(0.024, 0.074, 0.016),
        motorVent,
        Math.sin(a) * 0.196,
        0.2,
        Math.cos(a) * 0.196,
        0,
        a,
        0,
        false,
      );
    }
    // machined accent groove + top cap details
    b.add(new THREE.CylinderGeometry(0.2015, 0.2015, 0.007, 36), motorAccent, 0, 0.253, 0, 0, 0, 0, false);
    b.add(new THREE.TorusGeometry(0.128, 0.011, 8, 40), motorAccent, 0, 0.311, 0, Math.PI / 2, 0, 0, false);
    b.add(new THREE.CylinderGeometry(0.07, 0.078, 0.022, 20), motorBase, 0, 0.318, 0);
    b.add(new THREE.TorusGeometry(0.045, 0.009, 8, 24), motorShaft, 0, 0.328, 0, Math.PI / 2, 0, 0, false);
    // shaft
    b.add(new THREE.CylinderGeometry(0.026, 0.026, 0.115, 12), motorShaft, 0, 0.36, 0);
    // three phase wires curving down toward the frame centre
    b.add(tubeGeo([[-0.15, 0.03, 0.06], [-0.22, 0.012, 0.05], [-0.3, -0.02, 0.02], [-0.36, -0.045, 0.0]], 0.012, 12, 6), motorWireDark);
    b.add(tubeGeo([[-0.16, 0.03, 0.0], [-0.24, 0.01, -0.01], [-0.33, -0.025, -0.045], [-0.39, -0.05, -0.06]], 0.012, 12, 6), motorWireRed);
    b.add(tubeGeo([[-0.14, 0.03, -0.06], [-0.2, 0.012, -0.08], [-0.28, -0.02, -0.1], [-0.33, -0.045, -0.13]], 0.012, 12, 6), motorWireDark);
    b.commit();
    return g;
  }
  const motorTemplate = buildMotorTemplate();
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
  // PROPELLERS (×4) — smoke polycarbonate blades with coloured tips
  // =====================================================================
  const propHub = std({ color: 0x252a31, roughness: 0.3, metalness: 0.65, envMapIntensity: 1.1 });
  const propBolt = std({ color: 0xb6bec7, roughness: 0.25, metalness: 0.95 });
  const propBladeAmber = std({ color: 0xffffff, vertexColors: true, roughness: 0.22, metalness: 0.28, envMapIntensity: 1.3 });
  const propBladeTeal = std({ color: 0xffffff, vertexColors: true, roughness: 0.22, metalness: 0.28, envMapIntensity: 1.3 });
  const propNutAmber = std({ color: 0xdd9a34, roughness: 0.3, metalness: 0.85, envMapIntensity: 1.15 });
  const propNutTeal = std({ color: 0x1fb3af, roughness: 0.3, metalness: 0.8, envMapIntensity: 1.1 });
  const propNylon = std({ color: 0xcfc8b8, roughness: 0.78, metalness: 0.02 });
  const propAccentAmber = new THREE.Color(0xf2a838);
  const propAccentTeal = new THREE.Color(0x20c2bd);

  const rotorGroups: Rotor[] = [];
  const propGroups: THREE.Group[] = [];
  for (const m of MOTORS) {
    const g = new THREE.Group();
    const b = new Batch(g);
    const amberCW = m.spin > 0;
    const bladeMat = amberCW ? propBladeAmber : propBladeTeal;
    const nutMat = amberCW ? propNutAmber : propNutTeal;
    const accent = amberCW ? propAccentAmber : propAccentTeal;
    // hub
    b.add(new THREE.CylinderGeometry(0.082, 0.088, 0.05, 20), propHub, 0, 0, 0);
    b.add(new THREE.CylinderGeometry(0.062, 0.07, 0.016, 18), propBolt, 0, 0.028, 0);
    // 3 blades
    for (let i = 0; i < 3; i++) {
      const bg = bladeGeometry(m.spin, accent);
      b.add(bg, bladeMat, 0, 0.004, 0, 0, -m.spin * ((i * Math.PI * 2) / 3), 0);
      bg.dispose();
    }
    // nyloc prop nut: flange + hex + nylon insert
    b.add(new THREE.CylinderGeometry(0.072, 0.076, 0.014, 20), nutMat, 0, 0.048, 0);
    b.add(new THREE.CylinderGeometry(0.056, 0.056, 0.032, 6), nutMat, 0, 0.07, 0);
    b.add(new THREE.CylinderGeometry(0.03, 0.03, 0.012, 16), propNylon, 0, 0.089, 0);
    b.commit();
    g.position.set(m.x, 0.535, m.z);
    lift.add(g);
    rotorGroups.push({ group: g, dir: m.spin });
    propGroups.push(g);
    partObjects.prop.push(g);
    const len = Math.hypot(m.x, m.z);
    explodeEntry(g, [m.x / len, 0.96, m.z / len], 1.0);
  }

  // =====================================================================
  // BATTERY — 6S LiPo pack with shrink wrap, straps, XT60 and balance lead
  // =====================================================================
  const batteryGroup = new THREE.Group();
  lift.add(batteryGroup);
  partObjects.battery.push(batteryGroup);
  const bat = new Batch(batteryGroup);

  const batShell = std({ map: texWrap, color: 0xffffff, roughness: 0.52, metalness: 0.08, envMapIntensity: 0.7 });
  const batLabel = std({ map: texBatLabel, color: 0xffffff, roughness: 0.5, metalness: 0.04 });
  const batSide = std({ map: texBatSide, color: 0xffffff, roughness: 0.52, metalness: 0.04 });
  const batStrap = std({ map: texStrap, color: 0xffffff, roughness: 0.82, metalness: 0.02 });
  const batBuckle = std({ color: 0x1a1d21, roughness: 0.5, metalness: 0.15 });
  const batYellow = std({ color: 0xefb01f, roughness: 0.42, metalness: 0.06 });
  const batGold = metalStd(0xd9b45c, 0.28);
  const batWireBlack = std({ color: 0x121316, roughness: 0.55, metalness: 0.05 });
  const batWireRed = std({ color: 0x9e3327, roughness: 0.55, metalness: 0.05 });
  const batWireColors = std({ color: 0xffffff, vertexColors: true, roughness: 0.52, metalness: 0.05 });
  const batPlugWhite = std({ color: 0xd8d4c8, roughness: 0.6, metalness: 0.02 });

  const batY = 0.66;
  const batZ = -0.1;
  bat.add(rbox(0.78, 0.3, 1.24, 0.05, 3), batShell, 0, batY, batZ);
  // labels: top, both sides, front
  bat.add(new THREE.PlaneGeometry(0.64, 1.0), batLabel, 0, batY + 0.1515, batZ, -Math.PI / 2, 0, 0, false, true);
  for (const sx of [-1, 1]) {
    bat.add(
      new THREE.PlaneGeometry(1.0, 0.2),
      batSide,
      sx * 0.3915,
      batY,
      batZ,
      0,
      (sx * Math.PI) / 2,
      0,
      false,
      true,
    );
  }
  bat.add(new THREE.PlaneGeometry(0.66, 0.22), batSide, 0, batY, batZ + 0.6205, 0, 0, 0, false, true);
  // top seams
  bat.add(rbox(0.79, 0.006, 0.012, 0.003), batBuckle, 0, batY + 0.152, batZ + 0.3, 0, 0, 0, false);
  bat.add(rbox(0.79, 0.006, 0.012, 0.003), batBuckle, 0, batY + 0.152, batZ - 0.3, 0, 0, 0, false);

  // two hook-and-loop straps
  for (const z of [-0.54, 0.08]) {
    bat.add(rbox(0.8, 0.009, 0.085, 0.003), batStrap, 0, batY + 0.155, z);
    bat.add(rbox(0.8, 0.009, 0.085, 0.003), batStrap, 0, batY - 0.155, z);
    for (const sx of [-1, 1]) {
      bat.add(rbox(0.009, 0.315, 0.085, 0.003), batStrap, sx * 0.395, batY, z);
    }
    // buckle on the right side
    bat.add(rbox(0.034, 0.105, 0.12, 0.01), batBuckle, 0.404, batY, z);
    bat.add(rbox(0.012, 0.058, 0.07, 0.004), batStrap, 0.423, batY, z, 0, 0, 0, false);
  }

  // XT60 pigtail on the front face
  bat.add(rbox(0.13, 0.095, 0.075, 0.012), batYellow, 0.2, batY - 0.06, batZ + 0.655);
  bat.add(rbox(0.055, 0.05, 0.01, 0.004), batGold, 0.176, batY - 0.06, batZ + 0.696, 0, 0, 0, false);
  bat.add(rbox(0.055, 0.05, 0.01, 0.004), batGold, 0.224, batY - 0.06, batZ + 0.696, 0, 0, 0, false);
  bat.add(tubeGeo([[0.17, batY - 0.1, batZ + 0.6], [0.17, batY - 0.08, batZ + 0.64], [0.176, batY - 0.06, batZ + 0.655]], 0.011, 10, 6), batWireRed);
  bat.add(tubeGeo([[0.23, batY - 0.1, batZ + 0.6], [0.23, batY - 0.08, batZ + 0.64], [0.224, batY - 0.06, batZ + 0.655]], 0.011, 10, 6), batWireBlack);

  // five-wire balance lead + white JST plug
  const balColors = [0x17181a, 0x9e3327, 0xd97a2e, 0xd8c04a, 0x3f8a4a];
  balColors.forEach((c, i) => {
    const z = batZ + 0.24 + i * 0.035;
    bat.add(
      tintedTube(
        [
          [-0.385, batY - 0.03, z],
          [-0.44, batY - 0.05, z + 0.01],
          [-0.48, batY - 0.075, z + 0.03],
          [-0.505, batY - 0.095, 0.34 + i * 0.012],
        ],
        0.0055,
        c,
        12,
        5,
      ),
      batWireColors,
    );
  });
  bat.add(rbox(0.085, 0.05, 0.075, 0.008), batPlugWhite, -0.512, batY - 0.1, 0.375);
  bat.commit();
  explodeEntry(batteryGroup, [0, 1, -0.1], 1.6);

  // =====================================================================
  // ESC — 4-in-1 board with FETs, capacitors and solder pads
  // =====================================================================
  const escGroup = new THREE.Group();
  lift.add(escGroup);
  partObjects.esc.push(escGroup);
  const esc = new Batch(escGroup);

  const escPcb = std({ map: texPcbEsc, color: 0xffffff, roughness: 0.62, metalness: 0.18 });
  const escNylon = std({ color: 0x2a2e34, roughness: 0.72, metalness: 0.05 });
  const escGrommet = rubberStd(0x14161a);
  const escBlack = std({ color: 0x0b0d10, roughness: 0.5, metalness: 0.15 });
  const escSilver = metalStd(0xc4ccd4, 0.3);
  const escGold = metalStd(0xd9b45c, 0.25);
  const escCap = std({ color: 0xb98a3c, roughness: 0.42, metalness: 0.35 });
  const escWhite = std({ color: 0xd9d5c9, roughness: 0.6, metalness: 0.02 });
  const escWire = std({ color: 0x16181c, roughness: 0.58, metalness: 0.05 });

  const escT = 0.245;
  esc.add(rbox(0.66, 0.014, 0.66, 0.008, 2), escPcb, 0, escT, 0);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      esc.add(new THREE.CylinderGeometry(0.02, 0.02, 0.112, 12), escNylon, sx * 0.3, 0.182, sz * 0.3);
      esc.add(new THREE.CylinderGeometry(0.032, 0.032, 0.018, 16), escGrommet, sx * 0.3, 0.255, sz * 0.3);
      esc.add(new THREE.CylinderGeometry(0.026, 0.026, 0.006, 12), escBlack, sx * 0.3, 0.266, sz * 0.3, 0, 0, 0, false);
    }
  }
  // FETs: black packages with silver drain tabs
  const fetPos: [number, number][] = [
    [0.155, 0.235],
    [0.235, 0.155],
    [-0.155, 0.235],
    [-0.235, 0.155],
    [0.155, -0.235],
    [0.235, -0.155],
    [-0.155, -0.235],
    [-0.235, -0.155],
  ];
  for (const [fx, fz] of fetPos) {
    esc.add(rbox(0.095, 0.016, 0.075, 0.004), escBlack, fx, escT + 0.015, fz);
    esc.add(rbox(0.05, 0.006, 0.03, 0.002), escSilver, fx, escT + 0.025, fz);
  }
  // MCU + gate drivers
  esc.add(rbox(0.12, 0.012, 0.12, 0.004), escBlack, 0, escT + 0.014, 0);
  esc.add(rbox(0.026, 0.004, 0.026, 0.002), escSilver, -0.028, escT + 0.021, -0.028, 0, 0, 0, false);
  for (const sx of [-1, 1]) {
    esc.add(rbox(0.05, 0.01, 0.06, 0.003), escBlack, sx * 0.115, escT + 0.012, 0.02, 0, 0, 0, false);
  }
  // electrolytic capacitors toward the rear
  for (const sx of [-1, 1]) {
    esc.add(new THREE.CylinderGeometry(0.032, 0.032, 0.072, 18), escCap, sx * 0.2, 0.282, -0.255);
    esc.add(new THREE.CylinderGeometry(0.033, 0.033, 0.007, 18), escSilver, sx * 0.2, 0.321, -0.255, 0, 0, 0, false);
  }
  // battery power pads
  for (const sx of [-1, 1]) {
    esc.add(rbox(0.075, 0.006, 0.05, 0.002), escGold, sx * 0.09, escT + 0.01, -0.305, 0, 0, 0, false);
    esc.add(new THREE.CylinderGeometry(0.012, 0.012, 0.02, 8), escGold, sx * 0.09, escT + 0.02, -0.305, 0, 0, 0, false);
  }
  // motor phase pads on both edges
  for (const sx of [-1, 1]) {
    for (let k = 0; k < 3; k++) {
      esc.add(rbox(0.05, 0.006, 0.032, 0.002), escGold, sx * 0.306, escT + 0.01, sx * (0.215 - 0.05 * k), 0, 0, 0, false);
    }
  }
  // signal harness to the FC
  esc.add(rbox(0.115, 0.036, 0.05, 0.006), escWhite, 0.235, escT + 0.028, 0.3);
  for (let i = 0; i < 6; i++) {
    esc.add(rbox(0.01, 0.012, 0.008, 0.002), escGold, 0.2 + i * 0.014, escT + 0.03, 0.327, 0, 0, 0, false);
  }
  for (let i = 0; i < 6; i++) {
    esc.add(
      tubeGeo(
        [
          [0.2 + i * 0.014, escT + 0.026, 0.29],
          [0.17 + i * 0.01, escT + 0.04, 0.25],
          [0.12 + i * 0.008, escT + 0.06, 0.2],
        ],
        0.0035,
        8,
        4,
      ),
      escWire,
    );
  }
  // SMD passives
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2 + 0.4;
    const r = 0.06 + (i % 4) * 0.035;
    esc.add(
      rbox(0.016, 0.005, 0.009, 0.001),
      i % 3 === 0 ? escCap : escBlack,
      Math.sin(a) * r,
      escT + 0.009,
      Math.cos(a) * r,
      0,
      a,
      0,
      false,
      false,
    );
  }
  esc.commit();
  explodeEntry(escGroup, [0, -1, 0], 0.7);

  // =====================================================================
  // FLIGHT CONTROLLER — soft-mounted board, USB-C, headers, sensors
  // =====================================================================
  const fcGroup = new THREE.Group();
  lift.add(fcGroup);
  partObjects.fc.push(fcGroup);
  const fc = new Batch(fcGroup);

  const fcPcb = std({ map: texPcbFc, color: 0xffffff, roughness: 0.6, metalness: 0.2 });
  const fcGummy = rubberStd(0x1b1e22);
  const fcBlack = std({ color: 0x0b0d10, roughness: 0.48, metalness: 0.2 });
  const fcSilver = metalStd(0xc7cfd7, 0.28);
  const fcGold = metalStd(0xd9b45c, 0.25);
  const fcWhite = std({ color: 0xd9d5c9, roughness: 0.6, metalness: 0.02 });
  const fcRed = std({ color: 0xb03a2c, roughness: 0.5, metalness: 0.05 });
  const fcWire = std({ color: 0x15171b, roughness: 0.58, metalness: 0.05 });

  const fcY = 0.335;
  // soft mounts between ESC and FC
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      fc.add(new THREE.CylinderGeometry(0.031, 0.034, 0.05, 14), fcGummy, sx * 0.26, 0.3, sz * 0.26);
      fc.add(new THREE.CylinderGeometry(0.021, 0.021, 0.014, 12), fcSilver, sx * 0.26, 0.325, sz * 0.26, 0, 0, 0, false);
    }
  }
  fc.add(rbox(0.62, 0.012, 0.62, 0.006, 2), fcPcb, 0, fcY, 0);
  // board screws
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      fc.add(new THREE.CylinderGeometry(0.022, 0.022, 0.008, 12), fcSilver, sx * 0.28, fcY + 0.009, sz * 0.28, 0, 0, 0, false);
      fc.add(new THREE.CylinderGeometry(0.009, 0.009, 0.004, 6), fcBlack, sx * 0.28, fcY + 0.014, sz * 0.28, 0, 0, 0, false);
    }
  }
  // MCU, IMU, baro, OSD
  fc.add(rbox(0.13, 0.014, 0.13, 0.004), fcBlack, 0, fcY + 0.014, 0);
  fc.add(rbox(0.024, 0.004, 0.024, 0.002), fcSilver, -0.03, fcY + 0.023, -0.03, 0, 0, 0, false);
  fc.add(rbox(0.06, 0.012, 0.06, 0.003), fcBlack, 0.155, fcY + 0.013, 0.12);
  fc.add(rbox(0.05, 0.014, 0.04, 0.003), fcSilver, -0.15, fcY + 0.014, 0.1);
  fc.add(rbox(0.045, 0.01, 0.035, 0.003), fcBlack, -0.12, fcY + 0.012, -0.15);
  // USB-C on the front edge
  fc.add(rbox(0.125, 0.052, 0.065, 0.012), fcSilver, 0, fcY + 0.018, 0.305);
  fc.add(rbox(0.088, 0.022, 0.012, 0.005), fcBlack, 0, fcY + 0.016, 0.339, 0, 0, 0, false);
  // 6-pin header at the rear
  fc.add(rbox(0.14, 0.026, 0.05, 0.004), fcBlack, -0.17, fcY + 0.02, -0.26);
  for (let i = 0; i < 6; i++) {
    fc.add(rbox(0.011, 0.036, 0.011, 0.002), fcGold, -0.23 + i * 0.024, fcY + 0.04, -0.26, 0, 0, 0, false);
  }
  // JST sockets + short wire stubs
  const jstPos: [number, number][] = [
    [0.2, 0.22],
    [0.24, 0.06],
    [0.22, -0.1],
  ];
  for (const [jx, jz] of jstPos) {
    fc.add(rbox(0.075, 0.042, 0.05, 0.006), fcWhite, jx, fcY + 0.025, jz);
    fc.add(
      tubeGeo(
        [
          [jx, fcY + 0.03, jz],
          [jx - 0.03, fcY + 0.05, jz - 0.01],
          [jx - 0.07, fcY + 0.06, jz - 0.02],
        ],
        0.0045,
        8,
        4,
      ),
      fcWire,
    );
  }
  // BOOT button and status LED pads
  fc.add(new THREE.CylinderGeometry(0.017, 0.017, 0.012, 12), fcRed, 0.16, fcY + 0.02, -0.16);
  fc.add(new THREE.CylinderGeometry(0.008, 0.008, 0.004, 8), fcGold, -0.22, fcY + 0.012, -0.2, 0, 0, 0, false);
  // SMD passives
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const r = 0.1 + (i % 3) * 0.05;
    fc.add(
      rbox(0.015, 0.005, 0.008, 0.001),
      i % 4 === 0 ? fcRed : fcBlack,
      Math.sin(a) * r,
      fcY + 0.009,
      Math.cos(a) * r,
      0,
      a,
      0,
      false,
      false,
    );
  }
  fc.commit();
  explodeEntry(fcGroup, [0, 1, 0], 0.9);

  // =====================================================================
  // FPV CAMERA — tilted body in the cage with lens, glass and wiring
  // =====================================================================
  const cameraGroup = new THREE.Group();
  cameraGroup.position.set(0, 0.305, 0.66);
  cameraGroup.rotation.x = -0.24;
  lift.add(cameraGroup);
  partObjects.camera.push(cameraGroup);
  const cam = new Batch(cameraGroup);

  const camBody = std({ color: 0x22262c, roughness: 0.4, metalness: 0.55, envMapIntensity: 1.1 });
  const camFace = std({ color: 0x2c3138, roughness: 0.34, metalness: 0.7 });
  const camBlack = std({ color: 0x08090b, roughness: 0.55, metalness: 0.25 });
  const camAmber = std({ color: 0xd99a35, roughness: 0.3, metalness: 0.8, envMapIntensity: 1.2 });
  const camSteel = metalStd(0xb9c1c9, 0.24);
  const camGlass = std({
    map: texLens,
    color: 0xffffff,
    roughness: 0.08,
    metalness: 0.45,
    envMapIntensity: 1.6,
    emissive: 0x0a1a2c,
    emissiveIntensity: 0.35,
  });
  const camWhite = std({ color: 0xd9d5c9, roughness: 0.62, metalness: 0.02 });
  const camWires = std({ color: 0xffffff, vertexColors: true, roughness: 0.55, metalness: 0.05 });

  cam.add(rbox(0.3, 0.28, 0.24, 0.03, 2), camBody, 0, 0, -0.005);
  cam.add(rbox(0.285, 0.265, 0.022, 0.018, 2), camFace, 0, 0, 0.118);
  // lens barrel + amber ring + glass
  cam.add(new THREE.TorusGeometry(0.079, 0.013, 10, 32), camAmber, 0, 0.015, 0.134);
  cam.add(new THREE.CylinderGeometry(0.064, 0.07, 0.05, 28), camBlack, 0, 0.015, 0.152, Math.PI / 2, 0, 0);
  cam.add(new THREE.CircleGeometry(0.056, 32), camGlass, 0, 0.015, 0.1785);
  // side pivots reaching the cage
  for (const sx of [-1, 1]) {
    cam.add(new THREE.CylinderGeometry(0.038, 0.038, 0.18, 16), camSteel, sx * 0.185, 0, -0.005, 0, 0, Math.PI / 2);
    cam.add(new THREE.CylinderGeometry(0.018, 0.018, 0.012, 6), camBlack, sx * 0.279, 0, -0.005, 0, 0, Math.PI / 2, false);
  }
  // top rib + side vents
  cam.add(rbox(0.26, 0.02, 0.17, 0.008), camFace, 0, 0.146, -0.01);
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      cam.add(rbox(0.008, 0.05, 0.016, 0.003), camBlack, sx * 0.151, -0.06, -0.06 + i * 0.05, 0, 0, 0, false);
    }
  }
  // rear connector + three-colour harness
  cam.add(rbox(0.075, 0.045, 0.04, 0.006), camWhite, 0.07, -0.055, -0.132);
  [0x17181a, 0xa8392c, 0xd8c04a].forEach((c, i) => {
    cam.add(
      tintedTube(
        [
          [0.07, -0.055, -0.145],
          [0.08 + i * 0.012, -0.1, -0.16],
          [0.1 + i * 0.015, -0.15, -0.17],
        ],
        0.004,
        c,
        8,
        4,
      ),
      camWires,
    );
  });
  cam.commit();
  explodeEntry(cameraGroup, [0, 0.1, 1], 0.92);

  // =====================================================================
  // VTX — board under the rear tail, heatsink, SMA pigtail and antenna
  // =====================================================================
  const vtxGroup = new THREE.Group();
  lift.add(vtxGroup);
  partObjects.vtx.push(vtxGroup);
  const vtx = new Batch(vtxGroup);

  const vtxPcb = std({ map: texPcbVtx, color: 0xffffff, roughness: 0.6, metalness: 0.2 });
  const vtxSilver = metalStd(0xc4ccd4, 0.3);
  const vtxBlack = std({ color: 0x0b0d10, roughness: 0.5, metalness: 0.2 });
  const vtxGold = metalStd(0xd9b45c, 0.26);
  const vtxTeal = std({ color: 0x1fa9a5, roughness: 0.38, metalness: 0.4 });
  const vtxCoax = std({ color: 0x131518, roughness: 0.55, metalness: 0.15 });
  const vtxWhite = std({ color: 0xd9d5c9, roughness: 0.6, metalness: 0.02 });

  vtx.add(rbox(0.42, 0.014, 0.34, 0.006, 2), vtxPcb, 0, 0.3, -0.66);
  // mounting posts up to the tail plate
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      vtx.add(new THREE.CylinderGeometry(0.017, 0.017, 0.14, 10), vtxBlack, sx * 0.17, 0.37, -0.66 + sz * 0.16);
      vtx.add(new THREE.CylinderGeometry(0.024, 0.024, 0.008, 10), vtxSilver, sx * 0.17, 0.312, -0.66 + sz * 0.16, 0, 0, 0, false);
    }
  }
  // shield can on top
  vtx.add(rbox(0.21, 0.03, 0.16, 0.005), vtxSilver, -0.02, 0.322, -0.63);
  vtx.add(rbox(0.06, 0.02, 0.06, 0.004), vtxBlack, 0.12, 0.315, -0.62);
  // heatsink fins on the underside
  vtx.add(rbox(0.34, 0.012, 0.24, 0.004), vtxSilver, 0, 0.287, -0.66);
  for (let i = 0; i < 6; i++) {
    vtx.add(rbox(0.34, 0.04, 0.012, 0.003), vtxSilver, 0, 0.264, -0.76 + i * 0.04);
  }
  // SMA bulkhead at the rear edge + coax
  vtx.add(new THREE.CylinderGeometry(0.028, 0.028, 0.07, 16), vtxGold, 0.14, 0.33, -0.85, Math.PI / 2, 0, 0);
  vtx.add(new THREE.CylinderGeometry(0.042, 0.042, 0.014, 6), vtxGold, 0.14, 0.33, -0.836, Math.PI / 2, 0, 0);
  vtx.add(
    tubeGeo(
      [
        [0.12, 0.31, -0.72],
        [0.13, 0.315, -0.78],
        [0.14, 0.32, -0.83],
      ],
      0.008,
      10,
      5,
    ),
    vtxCoax,
  );
  // flexible stem to the lollipop antenna
  vtx.add(
    tubeGeo(
      [
        [0.14, 0.335, -0.87],
        [0.12, 0.45, -0.94],
        [0.06, 0.62, -1.02],
        [0.01, 0.82, -1.08],
        [0, 0.96, -1.11],
      ],
      0.012,
      24,
      7,
    ),
    vtxCoax,
  );
  // antenna capsule with teal sleeve and cap
  vtx.add(new THREE.CylinderGeometry(0.052, 0.052, 0.03, 18), vtxTeal, 0, 0.99, -1.115);
  vtx.add(new THREE.CylinderGeometry(0.044, 0.044, 0.15, 18), vtxBlack, 0, 1.075, -1.12);
  vtx.add(new THREE.SphereGeometry(0.044, 16, 10), vtxBlack, 0, 1.15, -1.12);
  // receiver wire + JST on the board
  vtx.add(rbox(0.07, 0.035, 0.045, 0.005), vtxWhite, 0.16, 0.312, -0.56);
  vtx.commit();
  explodeEntry(vtxGroup, [0, 0.1, -1], 0.95);

  // =====================================================================
  // RECEIVER — ELRS board on foam posts with two T-dipole antennas
  // =====================================================================
  const rxGroup = new THREE.Group();
  rxGroup.position.set(-0.38, 0, -0.58);
  lift.add(rxGroup);
  partObjects.receiver.push(rxGroup);
  const rx = new Batch(rxGroup);

  const rxPcb = std({ map: texPcbRx, color: 0xffffff, roughness: 0.62, metalness: 0.18 });
  const rxFoam = std({ color: 0x26292e, roughness: 0.95, metalness: 0.02 });
  const rxBlack = std({ color: 0x0b0d10, roughness: 0.5, metalness: 0.2 });
  const rxSilver = metalStd(0xc4ccd4, 0.3);
  const rxGold = metalStd(0xd9b45c, 0.25);
  const rxWhite = std({ color: 0xd9d5c9, roughness: 0.6, metalness: 0.02 });
  const rxGreen = std({ color: 0x3f8a4a, roughness: 0.5, metalness: 0.1, emissive: 0x2f7a38, emissiveIntensity: 0.8 });
  const rxRed = std({ color: 0xa8392c, roughness: 0.5, metalness: 0.1, emissive: 0x8a2a20, emissiveIntensity: 0.6 });
  const rxCoax = std({ color: 0x131518, roughness: 0.55, metalness: 0.15 });

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      rx.add(new THREE.CylinderGeometry(0.022, 0.026, 0.12, 10), rxFoam, sx * 0.14, 0.19, sz * 0.14);
    }
  }
  rx.add(rbox(0.36, 0.012, 0.36, 0.006, 2), rxPcb, 0, 0.256, 0);
  // radio module shield + MCU
  rx.add(rbox(0.13, 0.03, 0.13, 0.005), rxSilver, -0.03, 0.278, 0.02);
  rx.add(rbox(0.05, 0.012, 0.05, 0.003), rxBlack, 0.08, 0.268, 0.08);
  // bind button + status LEDs
  rx.add(new THREE.CylinderGeometry(0.014, 0.014, 0.012, 10), rxBlack, 0.11, 0.268, -0.1);
  rx.add(rbox(0.022, 0.008, 0.014, 0.002), rxGreen, -0.12, 0.268, -0.12, 0, 0, 0, false);
  rx.add(rbox(0.022, 0.008, 0.014, 0.002), rxRed, -0.09, 0.268, -0.12, 0, 0, 0, false);
  // tall JST connector under the anchor point
  rx.add(rbox(0.075, 0.06, 0.05, 0.006), rxWhite, -0.12, 0.285, -0.04);
  rx.add(
    tubeGeo(
      [
        [-0.12, 0.285, -0.065],
        [-0.14, 0.26, -0.09],
        [-0.16, 0.24, -0.12],
      ],
      0.0045,
      8,
      4,
    ),
    rxCoax,
  );
  // two T-dipole antennas trailing behind the board
  const antenna = (x0: number, z0: number, x1: number, z1: number, y1: number) => {
    rx.add(
      tubeGeo(
        [
          [x0, 0.258, z0],
          [x0 + (x1 - x0) * 0.5, 0.25, z0 + (z1 - z0) * 0.5],
          [x1, y1, z1],
        ],
        0.007,
        12,
        5,
      ),
      rxCoax,
    );
    rx.add(new THREE.CylinderGeometry(0.014, 0.014, 0.05, 8), rxBlack, x1, y1, z1, Math.PI / 2, 0, 0);
    rx.add(new THREE.CylinderGeometry(0.006, 0.006, 0.3, 8), rxGold, x1, y1, z1, 0, 0, Math.PI / 2);
  };
  antenna(-0.1, -0.16, -0.17, -0.33, 0.235);
  antenna(0.08, -0.16, 0.14, -0.37, 0.225);
  rx.commit();
  explodeEntry(rxGroup, [-0.8, 0.15, -0.7], 0.72);

  // =====================================================================
  // GPS — mast on the rear tail with a ceramic patch puck
  // =====================================================================
  const gpsGroup = new THREE.Group();
  lift.add(gpsGroup);
  partObjects.gps.push(gpsGroup);
  const gps = new Batch(gpsGroup);

  const gpsBase = std({ color: 0x22262c, roughness: 0.4, metalness: 0.6 });
  const gpsMast = std({ color: 0x2c3138, roughness: 0.32, metalness: 0.75 });
  const gpsShell = std({ color: 0x2b2f35, roughness: 0.45, metalness: 0.35 });
  const gpsAmber = std({ color: 0xd99a35, roughness: 0.34, metalness: 0.75 });
  const gpsPatch = std({ map: texGps, color: 0xffffff, roughness: 0.42, metalness: 0.1 });
  const gpsBlack = std({ color: 0x0b0d10, roughness: 0.55, metalness: 0.2 });

  gps.add(rbox(0.2, 0.022, 0.14, 0.01), gpsBase, 0, 0.487, -0.74);
  for (const sz of [-1, 1]) {
    gps.add(new THREE.CylinderGeometry(0.012, 0.012, 0.008, 8), gpsBlack, 0, 0.5, -0.74 + sz * 0.045, 0, 0, 0, false);
  }
  gps.add(new THREE.CylinderGeometry(0.015, 0.017, 0.5, 12), gpsMast, 0, 0.74, -0.74);
  gps.add(new THREE.CylinderGeometry(0.03, 0.036, 0.04, 14), gpsBase, 0, 0.52, -0.74);
  gps.add(new THREE.CylinderGeometry(0.026, 0.03, 0.02, 12), gpsBase, 0, 0.975, -0.74);
  // puck
  gps.add(new THREE.CylinderGeometry(0.155, 0.145, 0.06, 32), gpsShell, 0, 1.02, -0.74);
  gps.add(new THREE.CylinderGeometry(0.16, 0.16, 0.018, 32), gpsAmber, 0, 1.055, -0.74);
  gps.add(new THREE.CylinderGeometry(0.142, 0.15, 0.02, 32), gpsShell, 0, 1.072, -0.74);
  gps.add(new THREE.CircleGeometry(0.108, 32), gpsPatch, 0, 1.0825, -0.74, -Math.PI / 2, 0, 0, false, true);
  gps.add(new THREE.TorusGeometry(0.126, 0.006, 8, 32), gpsAmber, 0, 1.0825, -0.74, Math.PI / 2, 0, 0, false);
  gps.commit();
  explodeEntry(gpsGroup, [0, 1, -0.25], 1.0);

  // =====================================================================
  // PAYLOAD — action camera on a TPU tray above the FPV cage
  // =====================================================================
  const payloadGroup = new THREE.Group();
  lift.add(payloadGroup);
  partObjects.payload.push(payloadGroup);
  const pay = new Batch(payloadGroup);

  const payBody = std({ color: 0x25292f, roughness: 0.44, metalness: 0.5, envMapIntensity: 1.05 });
  const payDark = std({ color: 0x101216, roughness: 0.52, metalness: 0.35 });
  const payRubber = rubberStd(0x121417);
  const paySilver = metalStd(0xb9c1c9, 0.26);
  const payTpu = std({ color: 0x2a2d31, roughness: 0.9, metalness: 0.03 });
  const payScreen = std({ map: texScreen, color: 0xffffff, roughness: 0.24, metalness: 0.12 });
  const payGlass = std({
    map: texLens,
    color: 0xffffff,
    roughness: 0.06,
    metalness: 0.5,
    envMapIntensity: 1.6,
    emissive: 0x0a1a2c,
    emissiveIntensity: 0.3,
  });
  const payRed = std({ color: 0xc23a2c, roughness: 0.4, metalness: 0.2, emissive: 0x8a1f16, emissiveIntensity: 0.7 });

  // tray + two risers
  pay.add(rbox(0.5, 0.05, 0.34, 0.012), payTpu, 0, 0.507, 0.72);
  for (const sx of [-1, 1]) {
    pay.add(rbox(0.09, 0.035, 0.09, 0.008), payTpu, sx * 0.13, 0.545, 0.78);
    pay.add(new THREE.CylinderGeometry(0.012, 0.012, 0.012, 8), paySilver, sx * 0.13, 0.568, 0.78);
  }

  const actionCam = new THREE.Group();
  actionCam.position.set(0, 0.72, 0.78);
  actionCam.rotation.x = -0.12;
  payloadGroup.add(actionCam);
  const ac = new Batch(actionCam);

  ac.add(rbox(0.46, 0.34, 0.28, 0.035, 2), payBody, 0, 0, 0);
  // front lens housing
  ac.add(rbox(0.2, 0.2, 0.06, 0.02), payDark, 0, 0.01, 0.15);
  ac.add(new THREE.CylinderGeometry(0.072, 0.078, 0.05, 28), payDark, 0, 0.01, 0.195, Math.PI / 2, 0, 0);
  ac.add(new THREE.TorusGeometry(0.078, 0.009, 8, 28), paySilver, 0, 0.01, 0.215);
  ac.add(new THREE.CircleGeometry(0.066, 32), payGlass, 0, 0.01, 0.2215);
  // front status screen + REC dot
  ac.add(new THREE.PlaneGeometry(0.15, 0.075), payScreen, -0.1, 0.105, 0.1415, 0, 0, 0, false, true);
  ac.add(new THREE.CylinderGeometry(0.011, 0.011, 0.006, 10), payRed, 0.13, 0.105, 0.142, Math.PI / 2, 0, 0, false);
  // rear screen
  ac.add(new THREE.PlaneGeometry(0.36, 0.235), payScreen, 0, 0.01, -0.1415, 0, Math.PI, 0, false, true);
  ac.add(rbox(0.4, 0.012, 0.012, 0.004), payDark, 0, 0.14, -0.141);
  // top buttons + microphone dots
  for (const sx of [-1, 1]) {
    ac.add(new THREE.CylinderGeometry(0.019, 0.019, 0.012, 12), paySilver, sx * 0.13, 0.174, -0.02);
  }
  for (let i = 0; i < 3; i++) {
    ac.add(new THREE.CylinderGeometry(0.006, 0.006, 0.004, 6), payDark, -0.04 + i * 0.04, 0.174, 0.08, 0, 0, 0, false);
  }
  // side grips + bottom tripod insert
  for (const sx of [-1, 1]) {
    ac.add(rbox(0.022, 0.24, 0.21, 0.01), payRubber, sx * 0.232, -0.01, 0);
  }
  ac.add(new THREE.CylinderGeometry(0.022, 0.022, 0.012, 12), paySilver, 0, -0.176, 0);
  ac.commit();
  explodeEntry(payloadGroup, [0.22, 0.95, 0.4], 1.12);

  // =====================================================================
  // BUZZER — small board on the rear-right arm with a sounder can
  // =====================================================================
  const buzzerGroup = new THREE.Group();
  lift.add(buzzerGroup);
  partObjects.buzzer.push(buzzerGroup);
  const buzz = new Batch(buzzerGroup);

  const buzzPcb = std({ color: 0x16201c, roughness: 0.62, metalness: 0.15 });
  const buzzCan = std({ color: 0x111316, roughness: 0.42, metalness: 0.4 });
  const buzzCap = metalStd(0xb9c1c9, 0.35);
  const buzzWhite = std({ color: 0xd9d5c9, roughness: 0.6, metalness: 0.02 });
  const buzzWireR = std({ color: 0xa8392c, roughness: 0.55, metalness: 0.05 });
  const buzzWireB = std({ color: 0x15171b, roughness: 0.55, metalness: 0.05 });

  buzz.add(rbox(0.12, 0.012, 0.12, 0.006), buzzPcb, 0.52, 0.188, -0.52);
  buzz.add(new THREE.CylinderGeometry(0.044, 0.044, 0.08, 20), buzzCan, 0.52, 0.234, -0.52);
  buzz.add(new THREE.CylinderGeometry(0.045, 0.045, 0.006, 20), buzzCap, 0.52, 0.277, -0.52);
  buzz.add(new THREE.CylinderGeometry(0.013, 0.013, 0.006, 10), buzzCan, 0.52, 0.281, -0.52, 0, 0, 0, false);
  buzz.add(rbox(0.04, 0.03, 0.03, 0.004), buzzWhite, 0.468, 0.207, -0.472);
  buzz.add(
    tubeGeo(
      [
        [0.468, 0.202, -0.49],
        [0.49, 0.196, -0.5],
        [0.5, 0.19, -0.505],
      ],
      0.004,
      8,
      4,
    ),
    buzzWireR,
  );
  buzz.add(
    tubeGeo(
      [
        [0.475, 0.202, -0.49],
        [0.49, 0.194, -0.49],
        [0.5, 0.19, -0.49],
      ],
      0.004,
      8,
      4,
    ),
    buzzWireB,
  );
  buzz.commit();
  explodeEntry(buzzerGroup, [0.2, -0.2, -1], 0.5);

  // =====================================================================
  // ASSEMBLY — anchors, materials and pickable meshes
  // =====================================================================
  root.updateMatrixWorld(true);

  const hosts: Record<PartId, THREE.Object3D> = {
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

  const parts = {} as Record<PartId, PartRuntime>;
  const pickables: THREE.Mesh[] = [];
  const seen = new Set<THREE.Mesh>();

  for (const id of PART_ORDER) {
    const host = hosts[id];
    const world = new THREE.Vector3(...(ANCHOR_OVERRIDES[id] ?? PARTS[id].anchor));
    const local = host.worldToLocal(world.clone());
    const anchor = new THREE.Object3D();
    anchor.name = `anchor-${id}`;
    anchor.position.copy(local);
    host.add(anchor);

    const objects = partObjects[id];
    for (const obj of objects) {
      obj.traverse((child) => {
        const mesh = child as THREE.Mesh;
        if (!mesh.isMesh || seen.has(mesh)) return;
        seen.add(mesh);
        mesh.userData.partId = id;
        pickables.push(mesh);
      });
    }

    const materials = collectMaterials(objects);
    for (const m of materials) {
      if (m.userData.baseEmissive === undefined) {
        m.userData.baseEmissive = m.emissive.getHex();
        m.userData.baseEmissiveIntensity = m.emissiveIntensity;
      }
    }
    parts[id] = { id, objects, anchor, materials };
  }

  // LED strips sit inside frameBase but represent the buzzer part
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
    pickables,
  };
}
