import * as THREE from 'three';

function canvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')!];
}

export function carbonTexture(): THREE.CanvasTexture {
  const [c, g] = canvas(64, 64);
  g.fillStyle = '#22262b';
  g.fillRect(0, 0, 64, 64);
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      const even = (x + y) % 2 === 0;
      g.fillStyle = even ? '#2c3239' : '#191c20';
      if (even) g.fillRect(x * 8, y * 8 + 2, 8, 4);
      else g.fillRect(x * 8 + 2, y * 8, 4, 8);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(4, 4);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function pcbTexture(label: string, base = '#134a4c', accent = '#d9b25c'): THREE.CanvasTexture {
  const [c, g] = canvas(256, 256);
  g.fillStyle = base;
  g.fillRect(0, 0, 256, 256);
  // subtle copper pour grid
  g.strokeStyle = 'rgba(255,255,255,0.045)';
  g.lineWidth = 1;
  for (let i = 8; i < 256; i += 12) {
    g.beginPath();
    g.moveTo(i, 0);
    g.lineTo(i, 256);
    g.moveTo(0, i);
    g.lineTo(256, i);
    g.stroke();
  }
  // traces
  let seed = 7;
  const rnd = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  g.strokeStyle = accent;
  g.globalAlpha = 0.5;
  g.lineWidth = 2;
  for (let i = 0; i < 26; i++) {
    let x = Math.round(rnd() * 16) * 16;
    let y = Math.round(rnd() * 16) * 16;
    g.beginPath();
    g.moveTo(x, y);
    const steps = 2 + Math.floor(rnd() * 3);
    for (let s = 0; s < steps; s++) {
      if (rnd() > 0.5) x += (rnd() > 0.5 ? 1 : -1) * (16 + Math.round(rnd() * 2) * 16);
      else y += (rnd() > 0.5 ? 1 : -1) * (16 + Math.round(rnd() * 2) * 16);
      g.lineTo(x, y);
    }
    g.stroke();
    g.fillStyle = accent;
    g.beginPath();
    g.arc(x, y, 3.2, 0, Math.PI * 2);
    g.fill();
  }
  g.globalAlpha = 1;
  // silkscreen label
  g.fillStyle = 'rgba(246,240,224,0.85)';
  g.font = 'bold 26px "JetBrains Mono", monospace';
  g.fillText(label, 14, 34);
  g.strokeStyle = 'rgba(246,240,224,0.55)';
  g.lineWidth = 2;
  g.strokeRect(8, 8, 240, 240);
  // mounting holes
  g.fillStyle = '#0c1014';
  for (const [hx, hy] of [
    [22, 22],
    [234, 22],
    [22, 234],
    [234, 234],
  ]) {
    g.beginPath();
    g.arc(hx, hy, 5, 0, Math.PI * 2);
    g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function batteryLabelTexture(): THREE.CanvasTexture {
  const [c, g] = canvas(512, 384);
  g.fillStyle = '#16455a';
  g.fillRect(0, 0, 512, 384);
  // diagonal hazard band
  g.save();
  g.translate(512, 0);
  g.rotate(Math.PI / 4);
  g.fillStyle = '#e59b32';
  g.fillRect(-260, 190, 900, 40);
  g.fillStyle = '#1d2b36';
  g.fillRect(-260, 190, 900, 8);
  g.fillRect(-260, 222, 900, 8);
  g.restore();
  // title
  g.fillStyle = '#f6eddd';
  g.font = '900 78px "Asap", "Roboto Condensed", sans-serif';
  g.fillText('LiPo 6S', 28, 100);
  g.fillStyle = '#f0a53a';
  g.font = '700 44px "JetBrains Mono", monospace';
  g.fillText('1300 mAh · 100C', 28, 160);
  g.fillStyle = 'rgba(246,237,221,0.82)';
  g.font = '500 26px "JetBrains Mono", monospace';
  g.fillText('25.2V MAX · 22.2V NOM', 28, 290);
  g.fillText('DO NOT PUNCTURE / CRUSH', 28, 326);
  g.fillText('CHARGE UNDER SUPERVISION', 28, 358);
  // warning triangle
  g.fillStyle = '#e59b32';
  g.beginPath();
  g.moveTo(440, 258);
  g.lineTo(486, 336);
  g.lineTo(394, 336);
  g.closePath();
  g.fill();
  g.fillStyle = '#1d2b36';
  g.font = '900 54px "Asap", sans-serif';
  g.fillText('!', 433, 324);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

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
  grad.addColorStop(0, 'rgba(46,34,20,0.42)');
  grad.addColorStop(0.55, 'rgba(46,34,20,0.16)');
  grad.addColorStop(1, 'rgba(46,34,20,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
