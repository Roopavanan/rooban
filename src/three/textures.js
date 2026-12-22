/**
 * Procedural canvas textures: no image downloads needed for the room.
 * Text is drawn from content.js so the 3D boards always match the HTML.
 */
import * as THREE from 'three';
import { services, process, owner } from '../content.js';
import { priceText } from '../render.js';

const SERIF = '"Instrument Serif", Georgia, serif';
const SANS = 'Manrope, system-ui, sans-serif';
const HAND = 'Caveat, "Segoe Print", "Comic Sans MS", cursive';

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')];
}

export function toTexture(c, { srgb = true, aniso = 4 } = {}) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = aniso;
  return t;
}

/* deterministic random so the room looks the same every visit */
function rng(seed = 7) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

function wrap(ctx, text, maxW) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

/* ---------- floor planks ---------- */
export function floorTexture() {
  const [c, x] = canvas(1024, 1024);
  const r = rng(11);
  const rows = 8;
  const h = c.height / rows;
  for (let i = 0; i < rows; i++) {
    let px = -r() * 400;
    while (px < c.width) {
      const len = 260 + r() * 300;
      const l = 17 + r() * 6;
      x.fillStyle = `hsl(24 ${26 + r() * 10}% ${l}%)`;
      x.fillRect(px, i * h, len, h);
      x.globalAlpha = 0.08;
      for (let g = 0; g < 10; g++) {
        x.fillStyle = r() > 0.5 ? '#000' : '#fff';
        x.fillRect(px, i * h + r() * h, len, 1 + r() * 2);
      }
      x.globalAlpha = 1;
      x.fillStyle = 'rgba(0,0,0,.55)';
      x.fillRect(px, i * h, 2, h);
      px += len;
    }
    x.fillStyle = 'rgba(0,0,0,.6)';
    x.fillRect(0, i * h, c.width, 2);
  }
  const t = toTexture(c, { aniso: 8 });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2.5, 2.5);
  return t;
}

/* ---------- second monitor: code editor ---------- */
export function codeScreenTexture() {
  const [c, x] = canvas(1024, 600);
  const r = rng(21);
  x.fillStyle = '#0f1220';
  x.fillRect(0, 0, 1024, 600);
  x.fillStyle = '#151a2e';
  x.fillRect(0, 0, 190, 600); // file tree
  x.fillStyle = '#1b2140';
  x.fillRect(0, 0, 1024, 34); // tabs
  x.fillStyle = '#0f1220';
  x.fillRect(196, 4, 150, 30);
  x.font = `600 15px ${SANS}`;
  x.fillStyle = '#c9d1ff';
  x.fillText('studio.js', 214, 25);
  const files = ['src', '  app.js', '  content.js', '  three', '    room.js', '    street.js', 'public', 'index.html'];
  x.font = `500 15px ${SANS}`;
  files.forEach((f, i) => {
    x.fillStyle = i === 4 ? '#ffffff' : '#7f88b5';
    x.fillText(f, 16, 66 + i * 26);
  });
  const cols = ['#c792ea', '#82aaff', '#c3e88d', '#ffcb6b', '#89ddff', '#f78c6c', '#a6accd'];
  x.font = `500 15px ${SANS}`;
  for (let i = 0; i < 24; i++) {
    const y = 60 + i * 22;
    x.fillStyle = '#3d4470';
    x.fillText(String(i + 1).padStart(2, ' '), 204, y);
    let px = 246 + (i % 5 ? Math.floor(r() * 3) * 28 : 0);
    const n = 1 + Math.floor(r() * 5);
    for (let k = 0; k < n && px < 980; k++) {
      const w = 30 + r() * 110;
      x.fillStyle = cols[Math.floor(r() * cols.length)];
      x.globalAlpha = 0.85;
      roundRect(x, px, y - 11, w, 12, 3);
      x.fill();
      px += w + 10;
    }
    x.globalAlpha = 1;
  }
  x.fillStyle = '#7c5cff';
  x.fillRect(0, 578, 1024, 22); // status bar
  return toTexture(c, { aniso: 8 });
}

/* ---------- desk monitor: browser frame + screenshot or gradient ---------- */
export function createMonitorScreen() {
  const [c, x] = canvas(1280, 728);
  const tex = toTexture(c, { aniso: 8 });
  const cache = new Map();

  function draw(project, img) {
    const W = c.width;
    const H = c.height;
    x.fillStyle = '#0d1120';
    x.fillRect(0, 0, W, H);
    // browser chrome
    x.fillStyle = '#171c2c';
    x.fillRect(0, 0, W, 54);
    ['#ff5f57', '#febc2e', '#28c840'].forEach((col, i) => {
      x.fillStyle = col;
      x.beginPath();
      x.arc(30 + i * 26, 27, 8, 0, Math.PI * 2);
      x.fill();
    });
    x.fillStyle = '#0d1120';
    roundRect(x, 130, 12, W - 260, 30, 15);
    x.fill();
    x.fillStyle = '#9aa3b8';
    x.font = `600 17px ${SANS}`;
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText(project.url ? project.url.replace(/^https?:\/\//, '').replace(/\/$/, '') : project.name, W / 2, 28);
    const top = 54;
    const vh = H - top;
    if (img) {
      // cover-fit, anchored to top (shows the hero of the site)
      const s = Math.max(W / img.width, vh / img.height);
      const dw = img.width * s;
      x.drawImage(img, (W - dw) / 2, top, dw, img.height * s);
    } else {
      const g = x.createLinearGradient(0, top, W, H);
      g.addColorStop(0, project.gradient[0]);
      g.addColorStop(1, project.gradient[1]);
      x.fillStyle = g;
      x.fillRect(0, top, W, vh);
      x.fillStyle = 'rgba(255,255,255,.08)';
      for (let i = 0; i < 3; i++) {
        roundRect(x, 80 + i * 380, top + 420, 340, 180, 18);
        x.fill();
      }
      x.textAlign = 'left';
      x.fillStyle = 'rgba(255,255,255,.75)';
      x.font = `700 24px ${SANS}`;
      x.fillText(project.category.toUpperCase(), 80, top + 150);
      x.fillStyle = '#fff';
      x.font = `400 92px ${SERIF}`;
      x.fillText(project.name, 80, top + 250, W - 160);
      x.font = `500 26px ${SANS}`;
      x.fillStyle = 'rgba(255,255,255,.8)';
      x.fillText(project.stack.join('  ·  '), 80, top + 320);
    }
    tex.needsUpdate = true;
  }

  function show(project) {
    draw(project, null);
    const src = `/projects/${project.slug}.webp`;
    if (cache.has(src)) {
      const img = cache.get(src);
      if (img) draw(project, img);
      return;
    }
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      cache.set(src, img);
      if (current === project) draw(project, img);
    };
    img.onerror = () => cache.set(src, null);
    img.src = src;
  }
  let current = null;
  return {
    texture: tex,
    show(project) {
      current = project;
      show(project);
    },
    preload(project) {
      const src = `/projects/${project.slug}.webp`;
      if (cache.has(src)) return;
      const img = new Image();
      img.onload = () => cache.set(src, img);
      img.onerror = () => cache.set(src, null);
      img.src = src;
    },
  };
}

/* ---------- whiteboard with the three packages ---------- */
export function whiteboardTexture() {
  const [c, x] = canvas(1536, 832);
  const W = c.width;
  const H = c.height;
  x.fillStyle = '#eef1f5';
  x.fillRect(0, 0, W, H);
  const r = rng(5);
  // faint smudges
  for (let i = 0; i < 18; i++) {
    const g = x.createRadialGradient(r() * W, r() * H, 0, r() * W, r() * H, 80 + r() * 140);
    g.addColorStop(0, 'rgba(120,130,150,.06)');
    g.addColorStop(1, 'rgba(120,130,150,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
  }
  x.textBaseline = 'alphabetic';
  x.fillStyle = '#1b2a52';
  x.font = `700 92px ${HAND}`;
  x.fillText('Services', 70, 118);
  x.font = `600 44px ${HAND}`;
  x.fillStyle = '#5a6684';
  x.fillText('every project starts with a FREE audit →', 520, 112);

  const inks = ['#1e4fd8', '#d8322f', '#138a52'];
  const colW = (W - 140) / 3;
  services.forEach((s, i) => {
    const cx = 70 + i * colW;
    const ink = inks[i % inks.length];
    x.save();
    x.translate(cx, 200);
    x.rotate((r() - 0.5) * 0.03);
    x.fillStyle = ink;
    x.font = `700 66px ${HAND}`;
    x.fillText(s.name, 0, 40, colW - 40);
    x.strokeStyle = ink;
    x.lineWidth = 5;
    x.lineCap = 'round';
    x.beginPath();
    x.moveTo(0, 62);
    x.quadraticCurveTo(colW * 0.3, 54 + r() * 10, colW - 70, 60);
    x.stroke();
    x.font = `700 52px ${HAND}`;
    x.fillStyle = '#1b2a52';
    x.fillText(priceText(s), 0, 136, colW - 40);
    x.font = `600 34px ${HAND}`;
    x.fillStyle = '#2b3550';
    let y = 206;
    s.bullets.forEach((b) => {
      const lines = wrap(x, b, colW - 90);
      x.fillStyle = ink;
      x.fillText('✓', 0, y);
      x.fillStyle = '#2b3550';
      lines.slice(0, 4).forEach((ln, k) => x.fillText(ln, 46, y + k * 38));
      y += Math.min(lines.length, 4) * 38 + 20;
    });
    if (s.featured) {
      x.strokeStyle = ink;
      x.lineWidth = 4;
      x.beginPath();
      x.ellipse(colW / 2 - 30, 20, colW / 2 - 10, 74, -0.03, 0, Math.PI * 2);
      x.stroke();
    }
    x.restore();
  });
  return toTexture(c, { aniso: 8 });
}

/* ---------- framed process boards ---------- */
export function processFrameTexture(step, i) {
  const [c, x] = canvas(512, 660);
  const W = c.width;
  const H = c.height;
  const hues = ['#8b5cff', '#22d3ee', '#f59e0b', '#34d399'];
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#131a30');
  g.addColorStop(1, '#0a0e1a');
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);
  x.strokeStyle = 'rgba(255,255,255,.12)';
  x.lineWidth = 2;
  x.strokeRect(28, 28, W - 56, H - 56);
  // silver number
  const sg = x.createLinearGradient(0, 80, 0, 300);
  sg.addColorStop(0, '#f4f6fa');
  sg.addColorStop(0.55, '#8d96a8');
  sg.addColorStop(1, '#e3e7ee');
  x.fillStyle = sg;
  x.font = `400 230px ${SERIF}`;
  x.textBaseline = 'alphabetic';
  x.fillText(step.num, 52, 270);
  x.fillStyle = hues[i % 4];
  x.fillRect(58, 312, 70, 6);
  x.fillStyle = '#fff';
  x.font = `400 70px ${SERIF}`;
  x.fillText(step.title, 56, 400, W - 110);
  x.fillStyle = 'rgba(220,226,240,.72)';
  x.font = `500 25px ${SANS}`;
  wrap(x, step.text, W - 120)
    .slice(0, 6)
    .forEach((ln, k) => x.fillText(ln, 58, 460 + k * 34));
  return toTexture(c);
}
export const processFrames = () => process.map(processFrameTexture);

/** logo recoloured to a flat colour or gradient (used for neon + street sign) */
export function tintedLogo(img, color, w = 668) {
  const h = Math.round(w * (455 / 668));
  const [c, x] = canvas(w, h);
  x.drawImage(img, 0, 0, w, h);
  x.globalCompositeOperation = 'source-in';
  if (Array.isArray(color)) {
    const g = x.createLinearGradient(0, 0, w, 0);
    color.forEach((col, i) => g.addColorStop(i / (color.length - 1), col));
    x.fillStyle = g;
  } else x.fillStyle = color;
  x.fillRect(0, 0, w, h);
  return c;
}

/* ---------- neon sign: the RVN logo in violet→cyan neon ---------- */
export function neonTexture(logo) {
  const [c, x] = canvas(1024, 384);
  const W = c.width;
  const H = c.height;
  if (logo) {
    const lh = 300;
    const lw = lh * (668 / 455);
    const lx = (W - lw) / 2;
    const ly = (H - lh) / 2;
    const glowLogo = tintedLogo(logo, ['#a36bff', '#2ee6ff'], 880);
    for (const [blur, alpha] of [
      [60, 0.6],
      [26, 0.85],
      [8, 1],
    ]) {
      x.shadowColor = '#9b6bff';
      x.shadowBlur = blur;
      x.globalAlpha = alpha;
      x.drawImage(glowLogo, lx, ly, lw, lh);
    }
    // bright core so it reads as a lit tube
    x.shadowBlur = 0;
    x.globalAlpha = 0.35;
    x.drawImage(tintedLogo(logo, '#ffffff', 880), lx, ly, lw, lh);
    x.globalAlpha = 1;
    return toTexture(c);
  }
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.font = `800 230px ${SANS}`;
  const grad = x.createLinearGradient(200, 0, 820, 0);
  grad.addColorStop(0, '#a36bff');
  grad.addColorStop(1, '#2ee6ff');
  x.lineJoin = 'round';
  x.strokeStyle = grad;
  for (const [blur, width, alpha] of [
    [60, 18, 0.5],
    [28, 12, 0.8],
    [8, 7, 1],
  ]) {
    x.shadowColor = alpha < 1 ? '#9b6bff' : '#7ef0ff';
    x.shadowBlur = blur;
    x.globalAlpha = alpha;
    x.lineWidth = width;
    x.strokeText(owner.monogram, W / 2, H / 2 + 8);
  }
  x.globalAlpha = 1;
  x.shadowBlur = 0;
  x.strokeStyle = 'rgba(255,255,255,.9)';
  x.lineWidth = 2.5;
  x.strokeText(owner.monogram, W / 2, H / 2 + 8);
  return toTexture(c);
}

export function glowTexture(color = '#8b5cff') {
  const [c, x] = canvas(256, 256);
  const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  x.globalAlpha = 0.9;
  x.fillStyle = g;
  x.fillRect(0, 0, 256, 256);
  return toTexture(c);
}

/* ---------- phone screen on the tripod ---------- */
export function phoneScreenTexture() {
  const [c, x] = canvas(360, 720);
  const W = c.width;
  const H = c.height;
  const g = x.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#4a1f6b');
  g.addColorStop(0.5, '#1b2a4a');
  g.addColorStop(1, '#0f4f4a');
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);
  x.fillStyle = '#ff3b4f';
  x.beginPath();
  x.arc(40, 46, 10, 0, Math.PI * 2);
  x.fill();
  x.fillStyle = '#fff';
  x.font = `700 26px ${SANS}`;
  x.fillText('REC  00:15', 60, 56);
  x.strokeStyle = 'rgba(255,255,255,.35)';
  x.lineWidth = 2;
  x.strokeRect(W / 3, 0, 0.01, H);
  x.strokeRect((2 * W) / 3, 0, 0.01, H);
  x.strokeRect(0, H / 3, W, 0.01);
  x.strokeRect(0, (2 * H) / 3, W, 0.01);
  x.fillStyle = '#fff';
  x.beginPath();
  x.arc(W / 2, H - 70, 34, 0, Math.PI * 2);
  x.fill();
  x.fillStyle = '#ff3b4f';
  x.beginPath();
  x.arc(W / 2, H - 70, 26, 0, Math.PI * 2);
  x.fill();
  return toTexture(c);
}

/* ---------- small helpers for posters / book spines ---------- */
export function roundRect(x, px, py, w, h, r) {
  x.beginPath();
  x.moveTo(px + r, py);
  x.arcTo(px + w, py, px + w, py + h, r);
  x.arcTo(px + w, py + h, px, py + h, r);
  x.arcTo(px, py + h, px, py, r);
  x.arcTo(px, py, px + w, py, r);
  x.closePath();
}
