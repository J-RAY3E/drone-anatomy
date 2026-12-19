import * as THREE from 'three';

function canvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')!];
}

function rng(seed: number): () => number {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function mixHex(a: string, b: string, t: number): string {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const ar = (pa >> 16) & 255;
  const ag = (pa >> 8) & 255;
  const ab = pa & 255;
  const br = (pb >> 16) & 255;
  const bg = (pb >> 8) & 255;
  const bb = pb & 255;
  const r = Math.round(ar + (br - ar) * t);
  const g = Math.round(ag + (bg - ag) * t);
  const bl = Math.round(ab + (bb - ab) * t);
  return `rgb(${r}, ${g}, ${bl})`;
}

function rgbTriple(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function shade(hex: string, k: number): string {
  const [r, g, b] = rgbTriple(hex);
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(v * k)));
  return `rgb(${f(r)}, ${f(g)}, ${f(b)})`;
}

function finish(
  c: HTMLCanvasElement,
  opts: { srgb?: boolean; repeat?: boolean; aniso?: number } = {},
): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(c);
  if (opts.srgb !== false) t.colorSpace = THREE.SRGBColorSpace;
  if (opts.repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = opts.aniso ?? 8;
  t.needsUpdate = true;
  return t;
}

// =====================================================================
// CARBON FIBRE — 2×2 twill weave (colour) + matching roughness variation
// =====================================================================

const CARBON_N = 8;
const CARBON_S = 256;

export function carbonTexture(): THREE.CanvasTexture {
  const S = CARBON_S;
  const N = CARBON_N;
  const cell = S / N;
  const [c, g] = canvas(S, S);
  const rnd = rng(1337);
  g.fillStyle = '#0b0d10';
  g.fillRect(0, 0, S, S);
  for (let row = 0; row < N; row++) {
    for (let col = 0; col < N; col++) {
      const warp = ((col + row) % 4) < 2; // 2 over / 2 under twill
      const x = col * cell;
      const y = row * cell;
      const j = 0.88 + rnd() * 0.24;
      const light = warp ? 64 : 52;
      const mid = warp ? 40 : 33;
      const edge = warp ? 13 : 11;
      const grad = warp
        ? g.createLinearGradient(x, y, x + cell, y)
        : g.createLinearGradient(x, y, x, y + cell);
      grad.addColorStop(0, `rgb(${Math.round(edge * j)}, ${Math.round((edge + 2) * j)}, ${Math.round((edge + 5) * j)})`);
      grad.addColorStop(0.32, `rgb(${Math.round(mid * j)}, ${Math.round((mid + 4) * j)}, ${Math.round((mid + 9) * j)})`);
      grad.addColorStop(0.5, `rgb(${Math.round(light * j)}, ${Math.round((light + 5) * j)}, ${Math.round((light + 11) * j)})`);
      grad.addColorStop(0.68, `rgb(${Math.round(mid * j)}, ${Math.round((mid + 4) * j)}, ${Math.round((mid + 8) * j)})`);
      grad.addColorStop(1, `rgb(${Math.round(edge * j)}, ${Math.round((edge + 2) * j)}, ${Math.round((edge + 4) * j)})`);
      g.fillStyle = grad;
      g.fillRect(x, y, cell + 0.5, cell + 0.5);
      // fine filaments along the tow direction
      g.strokeStyle = warp ? 'rgba(200,215,230,0.09)' : 'rgba(200,215,230,0.06)';
      g.lineWidth = 1;
      for (let f = 0; f < 3; f++) {
        const o = Math.round((0.18 + rnd() * 0.64) * cell) + 0.5;
        g.beginPath();
        if (warp) {
          g.moveTo(x + o, y + 1);
          g.lineTo(x + o, y + cell - 1);
        } else {
          g.moveTo(x + 1, y + o);
          g.lineTo(x + cell - 1, y + o);
        }
        g.stroke();
      }
    }
  }
  // soft darkening in the crossing seams so the weave reads as woven, not tiled
  g.fillStyle = 'rgba(0,0,0,0.12)';
  for (let i = 0; i < N; i++) {
    for (let k = 0; k < 2; k++) {
      g.fillRect(0, i * cell, S, 1);
      g.fillRect(i * cell, 0, 1, S);
    }
  }
  return finish(c, { repeat: true, aniso: 8 });
}

export function carbonRoughnessTexture(): THREE.CanvasTexture {
  const S = CARBON_S;
  const N = CARBON_N;
  const cell = S / N;
  const [c, g] = canvas(S, S);
  const rnd = rng(4242);
  g.fillStyle = '#f2f2f2';
  g.fillRect(0, 0, S, S);
  for (let row = 0; row < N; row++) {
    for (let col = 0; col < N; col++) {
      const warp = ((col + row) % 4) < 2;
      const x = col * cell;
      const y = row * cell;
      const jitter = Math.round((rnd() - 0.5) * 26);
      const grad = warp
        ? g.createLinearGradient(x, y, x + cell, y)
        : g.createLinearGradient(x, y, x, y + cell);
      grad.addColorStop(0, `rgb(${238 + jitter},${238 + jitter},${238 + jitter})`);
      grad.addColorStop(0.5, `rgb(${150 + jitter},${150 + jitter},${150 + jitter})`);
      grad.addColorStop(1, `rgb(${238 + jitter},${238 + jitter},${238 + jitter})`);
      g.fillStyle = grad;
      g.fillRect(x, y, cell + 0.5, cell + 0.5);
    }
  }
  return finish(c, { srgb: false, repeat: true, aniso: 4 });
}

// =====================================================================
// PCB — dark solder mask, routed traces, vias, pads, footprints, silk
// =====================================================================

export function pcbTexture(label: string, base = '#131820', accent = '#c9a24a'): THREE.CanvasTexture {
  const S = 512;
  const [c, g] = canvas(S, S);
  const rnd = rng(7919 + label.length * 31);
  // solder-mask base with a soft sheen
  const bg = g.createLinearGradient(0, 0, S, S);
  bg.addColorStop(0, shade(base, 1.32));
  bg.addColorStop(0.45, base);
  bg.addColorStop(1, shade(base, 0.78));
  g.fillStyle = bg;
  g.fillRect(0, 0, S, S);

  // copper pours under the mask
  g.fillStyle = 'rgba(255,255,255,0.032)';
  g.strokeStyle = 'rgba(255,255,255,0.07)';
  g.lineWidth = 1.5;
  const pours: [number, number, number, number][] = [
    [36, 300, 190, 160],
    [286, 60, 180, 150],
    [300, 300, 170, 168],
  ];
  for (const [x, y, w, h] of pours) {
    g.beginPath();
    g.roundRect(x, y, w, h, 10);
    g.fill();
    g.stroke();
  }
  // ground-plane hatch
  g.strokeStyle = 'rgba(255,255,255,0.035)';
  g.lineWidth = 1;
  for (let i = -S; i < S; i += 9) {
    g.beginPath();
    g.moveTo(i, 0);
    g.lineTo(i + S, S);
    g.stroke();
  }

  // routed traces (orthogonal + 45° bends)
  const trace = (startX: number, startY: number, steps: number) => {
    let x = Math.round(startX / 12) * 12 + 6;
    let y = Math.round(startY / 12) * 12 + 6;
    g.beginPath();
    g.moveTo(x, y);
    for (let s = 0; s < steps; s++) {
      const dir = Math.floor(rnd() * 4);
      const len = (24 + Math.floor(rnd() * 4) * 24) * (rnd() > 0.5 ? 1 : -1);
      const d = Math.floor(rnd() * 3) * 12 * (rnd() > 0.5 ? 1 : -1);
      if (dir === 0) {
        x += len;
        g.lineTo(x, y);
        y += d;
        g.lineTo(x, y);
      } else if (dir === 1) {
        y += len;
        g.lineTo(x, y);
        x += d;
        g.lineTo(x, y);
      } else if (dir === 2) {
        x += len;
        y += len;
        g.lineTo(x, y);
      } else {
        x += len;
        y -= len;
        g.lineTo(x, y);
      }
    }
    g.stroke();
    // end pads / vias
    g.fillStyle = accent;
    g.beginPath();
    g.arc(x, y, 3.6, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#0a0c0f';
    g.beginPath();
    g.arc(x, y, 1.5, 0, Math.PI * 2);
    g.fill();
  };
  for (let i = 0; i < 34; i++) {
    g.strokeStyle = accent;
    g.globalAlpha = 0.3 + rnd() * 0.32;
    g.lineWidth = 1.2 + Math.floor(rnd() * 2) * 0.8;
    trace(20 + rnd() * 450, 80 + rnd() * 400, 2 + Math.floor(rnd() * 3));
  }
  g.globalAlpha = 1;

  // rows of exposed pads (connector footprints)
  const padRow = (x0: number, y0: number, n: number, dx: number, dy: number, w: number, h: number, color: string) => {
    g.fillStyle = color;
    for (let i = 0; i < n; i++) {
      g.beginPath();
      g.roundRect(x0 + i * dx, y0 + i * dy, w, h, 2);
      g.fill();
    }
  };
  g.fillStyle = 'rgba(236,232,220,0.6)';
  g.fillRect(48, 322, 166, 2);
  g.fillRect(48, 322, 2, 58);
  padRow(64, 334, 7, 22, 0, 12, 22, '#d7d9da');
  g.fillStyle = 'rgba(236,232,220,0.6)';
  g.fillRect(410, 36, 2, 150);
  g.fillRect(336, 36, 76, 2);
  padRow(418, 50, 6, 0, 22, 20, 11, accent);

  // IC footprint outlines + designators
  g.strokeStyle = 'rgba(238,233,220,0.5)';
  g.lineWidth = 1.6;
  g.strokeRect(300, 300, 92, 92);
  g.fillStyle = 'rgba(238,233,220,0.75)';
  g.beginPath();
  g.arc(312, 388, 4, 0, Math.PI * 2);
  g.fill();
  const marks = ['U1', 'U2', 'U3', 'U4', 'C1', 'C4', 'C9', 'R2', 'R6', 'R11', 'D1', 'L1', 'Q1', 'Q2', 'Q3', 'Q4'];
  g.font = '600 15px "JetBrains Mono", ui-monospace, monospace';
  const spots: [number, number][] = [
    [36, 46],
    [128, 46],
    [236, 46],
    [336, 150],
    [432, 220],
    [40, 220],
    [120, 220],
    [36, 296],
    [122, 492],
    [210, 492],
    [296, 492],
    [396, 492],
    [470, 300],
    [470, 340],
    [40, 500],
    [250, 292],
  ];
  marks.forEach((m, i) => {
    const [x, y] = spots[i];
    g.fillStyle = 'rgba(238,233,220,0.62)';
    g.fillText(m, x, y);
  });
  // silk pin labels
  g.font = '500 13px "JetBrains Mono", ui-monospace, monospace';
  const pins = ['GND', '5V', '3V3', 'TX', 'RX', 'SDA', 'SCL', 'BAT'];
  pins.forEach((p, i) => {
    g.fillStyle = 'rgba(238,233,220,0.5)';
    g.fillText(p, 57 + i * 19, 300);
  });

  // exposed gold test pads
  for (let i = 0; i < 7; i++) {
    const x = 60 + i * 30 + rnd() * 10;
    const y = 250 + rnd() * 22;
    g.fillStyle = accent;
    g.beginPath();
    g.arc(x, y, 4.2, 0, Math.PI * 2);
    g.fill();
  }

  // mounting holes with annular rings
  for (const [hx, hy] of [
    [26, 26],
    [486, 26],
    [26, 486],
    [486, 486],
  ]) {
    g.strokeStyle = accent;
    g.lineWidth = 3;
    g.beginPath();
    g.arc(hx, hy, 10, 0, Math.PI * 2);
    g.stroke();
    g.fillStyle = '#07090c';
    g.beginPath();
    g.arc(hx, hy, 6.5, 0, Math.PI * 2);
    g.fill();
  }

  // silkscreen frame + main label
  g.strokeStyle = 'rgba(240,235,222,0.42)';
  g.lineWidth = 2;
  g.strokeRect(9, 9, S - 18, S - 18);
  g.fillStyle = 'rgba(244,240,228,0.95)';
  g.font = '800 32px "JetBrains Mono", ui-monospace, monospace';
  g.fillText(label, 26, 62);
  g.fillStyle = accent;
  g.fillRect(26, 72, Math.min(250, 34 + label.length * 18), 3);
  g.fillStyle = 'rgba(240,235,222,0.6)';
  g.font = '600 13px "JetBrains Mono", ui-monospace, monospace';
  g.fillText('REV 2.1', 430, 46);

  // light scratches + dust for worn realism
  g.strokeStyle = 'rgba(255,255,255,0.05)';
  g.lineWidth = 1;
  for (let i = 0; i < 14; i++) {
    const x = rnd() * S;
    const y = rnd() * S;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + (rnd() - 0.5) * 70, y + (rnd() - 0.5) * 70);
    g.stroke();
  }
  return finish(c, { aniso: 8 });
}

// =====================================================================
// LiPo battery wrap, labels
// =====================================================================

export function batteryLabelTexture(): THREE.CanvasTexture {
  const W = 768;
  const H = 512;
  const [c, g] = canvas(W, H);
  // wrap base
  const bg = g.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#122630');
  bg.addColorStop(0.5, '#173441');
  bg.addColorStop(1, '#0d1c25');
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);
  // diagonal sheen bands
  g.save();
  g.rotate(-0.5);
  g.fillStyle = 'rgba(255,255,255,0.028)';
  for (let i = -4; i < 16; i++) g.fillRect(i * 90, -300, 34, 1400);
  g.restore();

  // top brand band
  g.fillStyle = '#e0a13a';
  g.fillRect(0, 0, W, 70);
  g.fillStyle = '#14181c';
  g.font = '900 46px "Asap", "Roboto Condensed", sans-serif';
  g.fillText('VOLTIX', 30, 52);
  g.font = '700 20px "JetBrains Mono", ui-monospace, monospace';
  g.textAlign = 'right';
  g.fillText('RACE SERIES · LiPo', W - 30, 45);
  g.textAlign = 'left';

  // main title
  g.fillStyle = '#f6efe1';
  g.font = '900 124px "Asap", "Roboto Condensed", sans-serif';
  g.fillText('6S LiPo', 30, 196);
  g.fillStyle = '#f0a53a';
  g.font = '800 54px "Asap", "Roboto Condensed", sans-serif';
  g.fillText('1300 mAh', 34, 258);
  g.fillStyle = 'rgba(246,239,225,0.88)';
  g.font = '600 25px "JetBrains Mono", ui-monospace, monospace';
  g.fillText('100C · 22.2V NOM', 318, 246);
  g.fillStyle = 'rgba(246,239,225,0.55)';
  g.font = '500 19px "JetBrains Mono", ui-monospace, monospace';
  g.fillText('25.2V MAX · 6 CELLS', 318, 272);

  // 6 cell pips
  for (let i = 0; i < 6; i++) {
    g.fillStyle = i < 5 ? '#f0a53a' : 'rgba(240,165,58,0.35)';
    g.beginPath();
    g.roundRect(560 + i * 30, 92, 22, 34, 4);
    g.fill();
  }
  g.fillStyle = 'rgba(246,239,225,0.75)';
  g.font = '600 15px "JetBrains Mono", ui-monospace, monospace';
  g.fillText('6S1P', 642, 148);

  // hazard band
  g.save();
  g.beginPath();
  g.rect(0, 330, W, 52);
  g.clip();
  g.fillStyle = '#101418';
  g.fillRect(0, 330, W, 52);
  g.fillStyle = '#e0a13a';
  for (let x = -80; x < W + 80; x += 56) {
    g.beginPath();
    g.moveTo(x, 382);
    g.lineTo(x + 28, 382);
    g.lineTo(x + 58, 330);
    g.lineTo(x + 30, 330);
    g.closePath();
    g.fill();
  }
  g.restore();

  // small print
  g.fillStyle = 'rgba(246,239,225,0.86)';
  g.font = '700 25px "JetBrains Mono", ui-monospace, monospace';
  g.fillText('DO NOT PUNCTURE / CRUSH / SHORT', 34, 428);
  g.fillStyle = 'rgba(246,239,225,0.6)';
  g.font = '500 20px "JetBrains Mono", ui-monospace, monospace';
  g.fillText('CHARGE UNDER SUPERVISION · 1C MAX', 34, 458);
  g.fillText('STORE AT 3.8V / CELL · 0-45 °C', 34, 486);

  // warning triangle
  g.fillStyle = '#e0a13a';
  g.beginPath();
  g.moveTo(690, 388);
  g.lineTo(742, 478);
  g.lineTo(638, 478);
  g.closePath();
  g.fill();
  g.fillStyle = '#14181c';
  g.font = '900 56px "Asap", sans-serif';
  g.fillText('!', 680, 468);

  // barcode
  const rnd = rng(9931);
  let bx = 610;
  for (let i = 0; i < 26; i++) {
    const w = 2 + Math.floor(rnd() * 4);
    if (i % 2 === 0) {
      g.fillStyle = 'rgba(246,239,225,0.85)';
      g.fillRect(bx, 412, w, 40);
    }
    bx += w + 1;
  }
  return finish(c, { aniso: 8 });
}

export function batterySideTexture(): THREE.CanvasTexture {
  const W = 512;
  const H = 128;
  const [c, g] = canvas(W, H);
  const bg = g.createLinearGradient(0, 0, W, 0);
  bg.addColorStop(0, '#0d1c25');
  bg.addColorStop(0.5, '#173441');
  bg.addColorStop(1, '#0e1e27');
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);
  // hazard block on the left
  g.save();
  g.beginPath();
  g.rect(0, 0, 118, H);
  g.clip();
  g.fillStyle = '#101418';
  g.fillRect(0, 0, 118, H);
  g.fillStyle = '#e0a13a';
  for (let x = -60; x < 160; x += 34) {
    g.beginPath();
    g.moveTo(x, H);
    g.lineTo(x + 17, H);
    g.lineTo(x + 17 + H, 0);
    g.lineTo(x + H, 0);
    g.closePath();
    g.fill();
  }
  g.restore();
  g.fillStyle = '#f6efe1';
  g.font = '900 44px "Asap", "Roboto Condensed", sans-serif';
  g.fillText('VOLTIX', 134, 56);
  g.fillStyle = '#f0a53a';
  g.font = '700 24px "JetBrains Mono", ui-monospace, monospace';
  g.fillText('6S 1300mAh 100C', 134, 90);
  g.fillStyle = 'rgba(246,239,225,0.62)';
  g.font = '500 17px "JetBrains Mono", ui-monospace, monospace';
  g.fillText('22.2V NOM · 25.2V MAX', 134, 114);
  g.fillStyle = '#e0a13a';
  g.fillRect(0, 0, W, 5);
  g.fillRect(0, H - 5, W, 5);
  return finish(c, { aniso: 8 });
}

export function batteryWrapTexture(): THREE.CanvasTexture {
  const S = 256;
  const [c, g] = canvas(S, S);
  const rnd = rng(5521);
  const bg = g.createLinearGradient(0, 0, S, S);
  bg.addColorStop(0, '#15303d');
  bg.addColorStop(0.5, '#102632');
  bg.addColorStop(1, '#0c1c25');
  g.fillStyle = bg;
  g.fillRect(0, 0, S, S);
  // soft shrink-wrap creases
  g.strokeStyle = 'rgba(255,255,255,0.055)';
  g.lineWidth = 2;
  for (let i = 0; i < 12; i++) {
    const y = rnd() * S;
    g.beginPath();
    g.moveTo(0, y);
    g.bezierCurveTo(S * 0.3, y + (rnd() - 0.5) * 30, S * 0.7, y + (rnd() - 0.5) * 30, S, y + (rnd() - 0.5) * 18);
    g.stroke();
  }
  g.strokeStyle = 'rgba(0,0,0,0.16)';
  for (let i = 0; i < 8; i++) {
    const x = rnd() * S;
    g.beginPath();
    g.moveTo(x, 0);
    g.lineTo(x + (rnd() - 0.5) * 40, S);
    g.stroke();
  }
  return finish(c, { repeat: true });
}

/** Woven nylon webbing / velcro strap texture. */
export function strapTexture(): THREE.CanvasTexture {
  const S = 64;
  const [c, g] = canvas(S, S);
  g.fillStyle = '#101215';
  g.fillRect(0, 0, S, S);
  for (let x = 0; x < S; x += 4) {
    g.fillStyle = 'rgba(255,255,255,0.11)';
    g.fillRect(x, 0, 1.4, S);
    g.fillStyle = 'rgba(0,0,0,0.4)';
    g.fillRect(x + 2, 0, 1.6, S);
  }
  g.fillStyle = 'rgba(255,255,255,0.06)';
  g.fillRect(0, 10, S, 2);
  g.fillRect(0, 46, S, 2);
  return finish(c, { repeat: true, aniso: 4 });
}

// =====================================================================
// Action-cam live-view screen, camera lens glass, GNSS ceramic patch
// =====================================================================

export function screenTexture(): THREE.CanvasTexture {
  const W = 320;
  const H = 208;
  const [c, g] = canvas(W, H);
  // sky / horizon
  const sky = g.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#1f2f57');
  sky.addColorStop(0.42, '#7a4d78');
  sky.addColorStop(0.62, '#f08a4b');
  sky.addColorStop(0.68, '#ffbf6e');
  sky.addColorStop(0.7, '#1a1a22');
  sky.addColorStop(1, '#0c1118');
  g.fillStyle = sky;
  g.fillRect(0, 0, W, H);
  // ridge silhouettes
  g.fillStyle = '#171822';
  g.beginPath();
  g.moveTo(0, 148);
  g.lineTo(40, 128);
  g.lineTo(78, 142);
  g.lineTo(120, 118);
  g.lineTo(168, 140);
  g.lineTo(214, 124);
  g.lineTo(262, 144);
  g.lineTo(320, 126);
  g.lineTo(320, H);
  g.lineTo(0, H);
  g.closePath();
  g.fill();
  // sun glow
  const sun = g.createRadialGradient(224, 140, 2, 224, 140, 46);
  sun.addColorStop(0, 'rgba(255,236,190,0.95)');
  sun.addColorStop(0.28, 'rgba(255,190,100,0.6)');
  sun.addColorStop(1, 'rgba(255,150,80,0)');
  g.fillStyle = sun;
  g.fillRect(160, 80, 130, 120);

  // OSD
  g.strokeStyle = 'rgba(220,255,250,0.85)';
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(160, 84);
  g.lineTo(160, 100);
  g.moveTo(160, 114);
  g.lineTo(160, 130);
  g.moveTo(144, 107);
  g.lineTo(176, 107);
  g.stroke();
  g.fillStyle = 'rgba(235,255,250,0.92)';
  g.font = '700 17px "JetBrains Mono", ui-monospace, monospace';
  g.fillText('22.2V', 12, H - 14);
  g.textAlign = 'right';
  g.fillText('4:18', W - 12, H - 14);
  g.textAlign = 'left';
  g.fillStyle = '#ff6a55';
  g.beginPath();
  g.arc(20, 22, 6, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = 'rgba(245,245,240,0.92)';
  g.font = '700 15px "JetBrains Mono", ui-monospace, monospace';
  g.fillText('REC 00:42', 32, 28);
  g.textAlign = 'right';
  g.fillText('1080p60', W - 12, 28);
  g.textAlign = 'left';
  // battery gauge
  g.strokeStyle = 'rgba(235,255,250,0.9)';
  g.lineWidth = 2;
  g.strokeRect(W - 74, H - 34, 46, 18);
  g.fillRect(W - 27, H - 29, 4, 8);
  g.fillStyle = '#39d98a';
  g.fillRect(W - 71, H - 31, 12, 12);
  g.fillRect(W - 57, H - 31, 12, 12);
  g.fillRect(W - 43, H - 31, 12, 12);
  return finish(c, { aniso: 4 });
}

export function lensTexture(): THREE.CanvasTexture {
  const S = 256;
  const [c, g] = canvas(S, S);
  g.fillStyle = '#04060a';
  g.fillRect(0, 0, S, S);
  // barrel rings
  const ring = (r: number, col: string, w: number) => {
    g.strokeStyle = col;
    g.lineWidth = w;
    g.beginPath();
    g.arc(128, 128, r, 0, Math.PI * 2);
    g.stroke();
  };
  ring(120, '#181c22', 10);
  ring(108, '#2a3038', 3);
  ring(100, '#101318', 8);
  // glass dome
  const glass = g.createRadialGradient(112, 108, 6, 128, 128, 92);
  glass.addColorStop(0, '#152a4a');
  glass.addColorStop(0.35, '#0b1830');
  glass.addColorStop(0.7, '#050a14');
  glass.addColorStop(1, '#020306');
  g.fillStyle = glass;
  g.beginPath();
  g.arc(128, 128, 94, 0, Math.PI * 2);
  g.fill();
  // anti-reflective coating arcs (violet / cyan)
  g.lineCap = 'round';
  g.strokeStyle = 'rgba(96,150,255,0.55)';
  g.lineWidth = 7;
  g.beginPath();
  g.arc(128, 128, 66, Math.PI * 0.92, Math.PI * 1.45);
  g.stroke();
  g.strokeStyle = 'rgba(176,104,232,0.42)';
  g.lineWidth = 5;
  g.beginPath();
  g.arc(128, 128, 76, Math.PI * 1.5, Math.PI * 1.95);
  g.stroke();
  g.strokeStyle = 'rgba(70,210,220,0.4)';
  g.lineWidth = 4;
  g.beginPath();
  g.arc(128, 128, 56, Math.PI * 0.05, Math.PI * 0.42);
  g.stroke();
  // specular highlights
  const hl = g.createRadialGradient(98, 92, 1, 98, 92, 28);
  hl.addColorStop(0, 'rgba(255,255,255,0.92)');
  hl.addColorStop(0.35, 'rgba(190,225,255,0.4)');
  hl.addColorStop(1, 'rgba(160,210,255,0)');
  g.fillStyle = hl;
  g.beginPath();
  g.ellipse(98, 92, 26, 16, -0.6, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = 'rgba(255,255,255,0.8)';
  g.beginPath();
  g.arc(96, 90, 5.5, 0, Math.PI * 2);
  g.fill();
  // aperture hint
  g.strokeStyle = 'rgba(120,150,190,0.25)';
  g.lineWidth = 3;
  g.beginPath();
  g.arc(128, 128, 30, 0, Math.PI * 2);
  g.stroke();
  return finish(c, { aniso: 4 });
}

export function gpsPatchTexture(): THREE.CanvasTexture {
  const S = 256;
  const [c, g] = canvas(S, S);
  const rnd = rng(811);
  g.fillStyle = '#d6d1c3';
  g.fillRect(0, 0, S, S);
  // ceramic speckle
  for (let i = 0; i < 900; i++) {
    g.fillStyle = rnd() > 0.5 ? 'rgba(255,255,255,0.18)' : 'rgba(90,84,72,0.12)';
    g.fillRect(rnd() * S, rnd() * S, 2, 2);
  }
  // corner cut mark (patch orientation)
  g.fillStyle = '#2a2c2e';
  g.beginPath();
  g.moveTo(186, 22);
  g.lineTo(222, 58);
  g.lineTo(222, 22);
  g.closePath();
  g.fill();
  // printed meander antenna
  g.strokeStyle = '#8f8c84';
  g.lineWidth = 7;
  g.lineJoin = 'miter';
  g.beginPath();
  g.moveTo(58, 70);
  g.lineTo(186, 70);
  g.lineTo(186, 112);
  g.lineTo(82, 112);
  g.lineTo(82, 154);
  g.lineTo(162, 154);
  g.lineTo(162, 196);
  g.lineTo(74, 196);
  g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.28)';
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(58, 67);
  g.lineTo(186, 67);
  g.lineTo(186, 109);
  g.stroke();
  // feed pin
  g.fillStyle = '#c9a24a';
  g.beginPath();
  g.arc(204, 178, 9, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#17191c';
  g.beginPath();
  g.arc(204, 178, 3.4, 0, Math.PI * 2);
  g.fill();
  // typography
  g.fillStyle = '#4c4a44';
  g.font = '800 21px "JetBrains Mono", ui-monospace, monospace';
  g.fillText('GNSS', 52, 44);
  g.font = '600 13px "JetBrains Mono", ui-monospace, monospace';
  g.fillText('M10 · L1/L5', 122, 44);
  g.fillText('A', 36, 214);
  g.fillStyle = '#b13b2e';
  g.beginPath();
  g.moveTo(44, 196);
  g.lineTo(58, 190);
  g.lineTo(58, 202);
  g.closePath();
  g.fill();
  return finish(c, { aniso: 4 });
}

/** Soft white radial mat that grounds the drone on the workbench background. */
export function workbenchMatTexture(): THREE.CanvasTexture {
  const S = 512;
  const [c, g] = canvas(S, S);
  const grad = g.createRadialGradient(256, 256, 20, 256, 256, 252);
  grad.addColorStop(0, 'rgba(255,255,255,0.16)');
  grad.addColorStop(0.55, 'rgba(255,255,255,0.09)');
  grad.addColorStop(0.82, 'rgba(255,255,255,0.03)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, S, S);
  // faint stitched ring
  g.strokeStyle = 'rgba(255,255,255,0.2)';
  g.lineWidth = 2;
  g.setLineDash([6, 10]);
  g.beginPath();
  g.arc(256, 256, 200, 0, Math.PI * 2);
  g.stroke();
  g.setLineDash([]);
  return finish(c, { aniso: 4 });
}

// =====================================================================
// Overlays (unchanged exports used by DroneScene)
// =====================================================================

function withAlpha(color: string, alpha: number): string {
  const c = color.trim();
  if (c.startsWith('#')) {
    const hex = c.slice(1);
    const full = hex.length === 3 ? hex.split('').map((ch) => ch + ch).join('') : hex;
    const n = parseInt(full, 16);
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
  }
  const m = c.match(/^rgba?\(([^)]+)\)$/);
  if (m) {
    const parts = m[1].split(',').map((s) => s.trim());
    return `rgba(${parts[0]}, ${parts[1]}, ${parts[2]}, ${alpha})`;
  }
  return c;
}

export function glowTexture(inner = 'rgba(26,163,161,1)', outer = 'rgba(26,163,161,0)'): THREE.CanvasTexture {
  const [c, g] = canvas(128, 128);
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, inner);
  grad.addColorStop(0.35, withAlpha(inner, 0.55));
  grad.addColorStop(1, outer);
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function ringTexture(color = '#1aa3a1'): THREE.CanvasTexture {
  const [c, g] = canvas(128, 128);
  g.strokeStyle = color;
  g.lineWidth = 7;
  g.beginPath();
  g.arc(64, 64, 44, 0, Math.PI * 2);
  g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.85)';
  g.lineWidth = 2.5;
  g.beginPath();
  g.arc(64, 64, 44, 0, Math.PI * 2);
  g.stroke();
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 62);
  grad.addColorStop(0, withAlpha(color, 0.35));
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function softShadowTexture(): THREE.CanvasTexture {
  const [c, g] = canvas(256, 256);
  const grad = g.createRadialGradient(128, 128, 10, 128, 128, 128);
  grad.addColorStop(0, 'rgba(34,25,14,0.5)');
  grad.addColorStop(0.5, 'rgba(34,25,14,0.22)');
  grad.addColorStop(1, 'rgba(34,25,14,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export { mixHex };
