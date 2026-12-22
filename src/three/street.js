/**
 * Street intro: a night street with the RVN Studio shopfront.
 * Lives in its own THREE.Scene (own lights), shown only before entering.
 * Units: metres. Studio front face is z = 0, centred on x = 0.
 * Door centre ≈ (1.1, 1.4, 0): the camera walks in there.
 */
import * as THREE from 'three';
import { owner } from '../content.js';
import { toTexture, glowTexture, tintedLogo } from './textures.js';

const SANS = 'Manrope, system-ui, sans-serif';
const basic = (o) => new THREE.MeshBasicMaterial({ toneMapped: false, ...o });
const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: o.rough ?? 0.8, metalness: o.metal ?? 0, ...o.extra });

function rng(seed) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}
function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')];
}
function box(w, h, d, mat, x, y, z, parent) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}
function plane(w, h, mat, x, y, z, parent) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}

/* ---------------- textures ---------------- */
function facadeTexture({ seed, w, h, cols, rows, lit = 0.45, base = '#151927', groundShutters = true }) {
  const [c, x] = canvas(w, h);
  const r = rng(seed);
  x.fillStyle = base;
  x.fillRect(0, 0, w, h);
  // subtle concrete noise
  for (let i = 0; i < 2500; i++) {
    x.fillStyle = `rgba(255,255,255,${r() * 0.025})`;
    x.fillRect(r() * w, r() * h, 2, 2);
  }
  const floorH = h / rows;
  for (let row = 0; row < rows; row++) {
    const y0 = row * floorH;
    x.fillStyle = 'rgba(0,0,0,.35)';
    x.fillRect(0, y0 + floorH - 6, w, 6);
    if (groundShutters && row === rows - 1) {
      // closed shop shutters on the ground floor
      const sw = w / 2 - 40;
      for (let k = 0; k < 2; k++) {
        const sx = 20 + k * (w / 2);
        x.fillStyle = '#202533';
        x.fillRect(sx, y0 + floorH * 0.28, sw, floorH * 0.72 - 6);
        x.fillStyle = 'rgba(0,0,0,.35)';
        for (let l = 0; l < 22; l++) x.fillRect(sx, y0 + floorH * 0.28 + l * ((floorH * 0.7) / 22), sw, 2);
      }
      continue;
    }
    const cw = w / cols;
    for (let col = 0; col < cols; col++) {
      const wx = col * cw + cw * 0.2;
      const wy = y0 + floorH * 0.22;
      const ww = cw * 0.6;
      const wh = floorH * 0.55;
      const on = r() < lit;
      if (on) {
        const warm = r() > 0.3;
        const g = x.createLinearGradient(0, wy, 0, wy + wh);
        g.addColorStop(0, warm ? '#ffcf8f' : '#a9c8ff');
        g.addColorStop(1, warm ? '#c9773a' : '#5a78c9');
        x.fillStyle = g;
      } else {
        x.fillStyle = '#0a0d16';
      }
      x.fillRect(wx, wy, ww, wh);
      if (on && r() > 0.5) {
        x.fillStyle = 'rgba(0,0,0,.45)'; // half-closed blind
        x.fillRect(wx, wy, ww, wh * (0.2 + r() * 0.4));
      }
      x.fillStyle = 'rgba(255,255,255,.08)';
      x.fillRect(wx, wy + wh, ww, 4); // sill
    }
  }
  return toTexture(c);
}

function interiorTexture(logo) {
  // what you see through the shopfront glass: a warm studio at night
  const [c, x] = canvas(1024, 576);
  const W = c.width;
  const H = c.height;
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2a2140');
  g.addColorStop(0.6, '#3a2a35');
  g.addColorStop(1, '#5a3a2a');
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);
  // warm pool of light
  const p = x.createRadialGradient(W * 0.42, H * 0.55, 10, W * 0.42, H * 0.55, W * 0.5);
  p.addColorStop(0, 'rgba(255,190,120,.75)');
  p.addColorStop(1, 'rgba(255,190,120,0)');
  x.fillStyle = p;
  x.fillRect(0, 0, W, H);
  // back-wall neon logo (violet)
  if (logo) {
    x.save();
    x.shadowColor = '#9b6bff';
    x.shadowBlur = 30;
    x.globalAlpha = 0.9;
    const lw = 200;
    x.drawImage(tintedLogo(logo, '#c7a8ff'), W * 0.66, H * 0.14, lw, lw * (455 / 668));
    x.restore();
  }
  // desk + glowing monitor silhouette
  x.fillStyle = '#1a1420';
  x.fillRect(W * 0.18, H * 0.66, W * 0.44, 18);
  x.fillRect(W * 0.2, H * 0.66, 12, H * 0.34);
  x.fillRect(W * 0.6, H * 0.66, 12, H * 0.34);
  const mg = x.createLinearGradient(0, H * 0.38, 0, H * 0.62);
  mg.addColorStop(0, '#9fe6ff');
  mg.addColorStop(1, '#3d8bd6');
  x.fillStyle = '#0d0f16';
  x.fillRect(W * 0.3 - 8, H * 0.38 - 8, W * 0.2 + 16, H * 0.25 + 16);
  x.fillStyle = mg;
  x.fillRect(W * 0.3, H * 0.38, W * 0.2, H * 0.25);
  // ring light
  x.strokeStyle = '#fff3e0';
  x.lineWidth = 9;
  x.shadowColor = '#fff3e0';
  x.shadowBlur = 25;
  x.beginPath();
  x.arc(W * 0.8, H * 0.55, 46, 0, Math.PI * 2);
  x.stroke();
  x.shadowBlur = 0;
  x.fillStyle = '#1a1420';
  x.fillRect(W * 0.8 - 3, H * 0.55 + 46, 6, H * 0.4);
  // plant
  x.fillStyle = '#1f3b2a';
  x.beginPath();
  x.arc(W * 0.08, H * 0.6, 60, 0, Math.PI * 2);
  x.fill();
  // little "OPEN" neon
  x.font = `800 46px ${SANS}`;
  x.shadowColor = '#ff4fa0';
  x.shadowBlur = 20;
  x.strokeStyle = '#ff7cc0';
  x.lineWidth = 4;
  x.strokeText('OPEN', W * 0.05, H * 0.2);
  x.shadowBlur = 0;
  // glass reflection streaks
  const rf = x.createLinearGradient(0, 0, W, H);
  rf.addColorStop(0, 'rgba(255,255,255,.10)');
  rf.addColorStop(0.35, 'rgba(255,255,255,0)');
  rf.addColorStop(0.6, 'rgba(255,255,255,.06)');
  rf.addColorStop(0.7, 'rgba(255,255,255,0)');
  x.fillStyle = rf;
  x.fillRect(0, 0, W, H);
  return toTexture(c);
}

function signTexture(logo) {
  const [c, x] = canvas(2048, 288);
  const W = c.width;
  const H = c.height;
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#141a2e');
  g.addColorStop(1, '#0a0d18');
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);
  x.strokeStyle = 'rgba(255,255,255,.12)';
  x.lineWidth = 4;
  x.strokeRect(10, 10, W - 20, H - 20);
  // silver logo, softly backlit
  const lh = 200;
  const lw = lh * (668 / 455);
  const lx = W / 2 - 560;
  const ly = (H - lh) / 2;
  if (logo) {
    x.save();
    x.shadowColor = 'rgba(160,190,255,.55)';
    x.shadowBlur = 24;
    x.drawImage(tintedLogo(logo, ['#9a9a9a', '#f4f4f4', '#cfd3da'], Math.round(lw * 2)), lx, ly, lw, lh);
    x.restore();
  } else {
    x.fillStyle = '#e6e9ef';
    x.font = `800 180px ${SANS}`;
    x.fillText(owner.monogram, lx, ly + 170);
  }
  // divider + STUDIO
  x.fillStyle = 'rgba(255,255,255,.25)';
  x.fillRect(lx + lw + 50, 60, 3, H - 120);
  const sg = x.createLinearGradient(0, 70, 0, 210);
  sg.addColorStop(0, '#ffffff');
  sg.addColorStop(0.55, '#b9c0cf');
  sg.addColorStop(1, '#eef1f6');
  x.fillStyle = sg;
  x.font = `700 150px ${SANS}`;
  x.textBaseline = 'alphabetic';
  if ('letterSpacing' in x) x.letterSpacing = '22px';
  x.fillText('STUDIO', lx + lw + 110, 200);
  if ('letterSpacing' in x) x.letterSpacing = '8px';
  x.font = `700 30px ${SANS}`;
  x.fillStyle = '#8f9ab3';
  x.fillText(owner.tagline.toUpperCase(), lx + lw + 116, 252);
  return toTexture(c, { aniso: 8 });
}

function roadTexture() {
  const [c, x] = canvas(1024, 512);
  const r = rng(21);
  x.fillStyle = '#16181f';
  x.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 9000; i++) {
    const v = 20 + r() * 30;
    x.fillStyle = `rgb(${v},${v},${v + 6})`;
    x.fillRect(r() * 1024, r() * 512, 2, 2);
  }
  // centre dashes + edge lines
  x.fillStyle = 'rgba(230,220,180,.75)';
  for (let i = 0; i < 4; i++) x.fillRect(i * 256 + 40, 250, 150, 12);
  x.fillStyle = 'rgba(230,230,230,.35)';
  x.fillRect(0, 24, 1024, 6);
  x.fillRect(0, 482, 1024, 6);
  const t = toTexture(c, { aniso: 8 });
  t.wrapS = THREE.RepeatWrapping;
  t.repeat.set(10, 1);
  return t;
}

function paverTexture() {
  const [c, x] = canvas(512, 512);
  const r = rng(8);
  x.fillStyle = '#3a3b44';
  x.fillRect(0, 0, 512, 512);
  for (let gy = 0; gy < 8; gy++)
    for (let gx = 0; gx < 8; gx++) {
      const v = 52 + r() * 16;
      x.fillStyle = `rgb(${v},${v},${v + 8})`;
      x.fillRect(gx * 64 + 2, gy * 64 + 2, 60, 60);
    }
  const t = toTexture(c, { aniso: 8 });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(40, 2);
  return t;
}

function skyTexture() {
  const [c, x] = canvas(2048, 1024);
  const W = c.width;
  const H = c.height;
  const r = rng(13);
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#03050c');
  g.addColorStop(0.55, '#0b1230');
  g.addColorStop(0.85, '#231f4a');
  g.addColorStop(1, '#2d2448');
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);
  for (let i = 0; i < 600; i++) {
    x.fillStyle = `rgba(255,255,255,${0.2 + r() * 0.6})`;
    const s = r() * 1.8 + 0.4;
    x.fillRect(r() * W, r() * H * 0.6, s, s);
  }
  const mx = W * 0.72;
  const my = H * 0.16;
  const mg = x.createRadialGradient(mx, my, 6, mx, my, 160);
  mg.addColorStop(0, 'rgba(220,230,255,.5)');
  mg.addColorStop(1, 'rgba(220,230,255,0)');
  x.fillStyle = mg;
  x.fillRect(mx - 160, my - 160, 320, 320);
  x.fillStyle = '#eef2ff';
  x.beginPath();
  x.arc(mx, my, 30, 0, Math.PI * 2);
  x.fill();
  // distant skyline
  for (let bx = 0; bx < W; ) {
    const bw = 30 + r() * 80;
    const bh = 60 + r() * (r() > 0.85 ? 300 : 160);
    x.fillStyle = '#0c0f1f';
    x.fillRect(bx, H - bh, bw, bh);
    for (let k = 0; k < bw * bh * 0.004; k++) {
      x.fillStyle = r() > 0.35 ? 'rgba(255,196,120,.8)' : 'rgba(140,220,255,.7)';
      x.fillRect(bx + r() * (bw - 3), H - bh + r() * (bh - 3), 3, 3);
    }
    bx += bw + r() * 6;
  }
  return toTexture(c);
}

/* ---------------- street lamp ---------------- */
function lamp(x0, z0, parent, glowTex, withLight) {
  const metal = std('#15171d', { rough: 0.45, metal: 0.7 });
  const g = new THREE.Group();
  g.position.set(x0, 0.15, z0);
  box(0.16, 5.2, 0.16, metal, 0, 2.6, 0, g);
  box(0.1, 0.1, 1.3, metal, 0, 5.15, -0.6, g);
  box(0.5, 0.14, 0.32, metal, 0, 5.1, -1.2, g);
  plane(0.42, 0.24, basic({ color: '#ffd9a0' }), 0, 5.025, -1.2, g).rotation.x = Math.PI / 2;
  const halo = plane(1.6, 1.6, basic({ map: glowTex, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }), 0, 5.0, -1.2, g);
  halo.rotation.x = Math.PI / 2;
  const pool = plane(6, 6, basic({ map: glowTex, transparent: true, opacity: 0.28, depthWrite: false, blending: THREE.AdditiveBlending }), 0, 0.02, -1.2, g);
  pool.rotation.x = -Math.PI / 2;
  if (withLight) {
    const l = new THREE.PointLight('#ffcf8a', 22, 11, 2);
    l.position.set(0, 4.8, -1.2);
    g.add(l);
  }
  parent.add(g);
}

/* ---------------- build ---------------- */
export function buildStreet({ isMobile, logo, environment }) {
  const scene = new THREE.Scene();
  scene.environment = environment;
  scene.environmentIntensity = 0.18;
  const root = new THREE.Group();
  scene.add(root);

  // lights
  scene.add(new THREE.HemisphereLight('#3a4a80', '#0e0c12', isMobile ? 1.6 : 0.8));
  const moon = new THREE.DirectionalLight('#8fb0ff', 0.45);
  moon.position.set(-10, 20, 12);
  scene.add(moon);
  const shop = new THREE.PointLight('#ffb070', 26, 9, 2);
  shop.position.set(-2.4, 1.9, 1.4);
  scene.add(shop);
  if (!isMobile) {
    const door = new THREE.PointLight('#ffc888', 8, 5, 2);
    door.position.set(1.1, 2.6, 1.1);
    const sign = new THREE.PointLight('#a98bff', 7, 6, 2);
    sign.position.set(0, 4.1, 1.4);
    scene.add(door, sign);
  }

  // sky + skyline backdrop
  const sky = plane(240, 84, basic({ map: skyTexture() }), 0, 40, -70, root);
  sky.renderOrder = -1;

  // ground: far sidewalk, road, near sidewalk (camera side)
  const paver = paverTexture();
  const sideMat = std('#ffffff', { rough: 0.7, extra: { map: paver } });
  const side = plane(120, 4.2, sideMat, 0, 0.15, 2.1, root);
  side.rotation.x = -Math.PI / 2;
  const curbMat = std('#55575f', { rough: 0.6 });
  box(120, 0.15, 0.25, curbMat, 0, 0.075, 4.2, root);
  const road = plane(120, 12, std('#ffffff', { rough: 0.38, extra: { map: roadTexture() } }), 0, 0.001, 10.2, root);
  road.rotation.x = -Math.PI / 2;
  box(120, 0.15, 0.25, curbMat, 0, 0.075, 16.2, root);
  const far = plane(120, 4, sideMat, 0, 0.15, 18.2, root);
  far.rotation.x = -Math.PI / 2;
  // wide dark ground so the world never ends in view
  const ground = plane(260, 160, std('#0d0f16', { rough: 0.9 }), 0, -0.02, 0, root);
  ground.rotation.x = -Math.PI / 2;

  // --- the studio building ---
  const wall = std('#1d2233', { rough: 0.85 });
  box(12, 9.6, 8, wall, 0, 4.8, -4, root);
  const upper = plane(12, 4.3, std('#ffffff', { rough: 0.8, extra: { map: facadeTexture({ seed: 5, w: 1024, h: 384, cols: 5, rows: 2, lit: 0.55, groundShutters: false }), emissive: '#ffffff', emissiveIntensity: 0.25, emissiveMap: null } }), 0, 7.3, 0.01, root);
  upper.material.emissiveMap = upper.material.map;
  box(12.5, 0.35, 0.6, std('#2a3048', { rough: 0.6 }), 0, 9.6, 0.1, root); // cornice
  box(12.2, 0.16, 0.3, std('#2a3048', { rough: 0.6 }), 0, 5.1, 0.12, root); // floor band
  const trim = std('#0c0e15', { rough: 0.35, metal: 0.6 });

  // shopfront window (interior glow behind glass)
  const interior = interiorTexture(logo);
  plane(4.6, 2.6, basic({ map: interior }), -2.9, 1.8, 0.02, root);
  plane(4.6, 2.6, new THREE.MeshStandardMaterial({ color: '#9fb6ff', roughness: 0.05, transparent: true, opacity: 0.08, depthWrite: false }), -2.9, 1.8, 0.06, root);
  box(4.8, 0.12, 0.2, trim, -2.9, 0.45, 0.08, root);
  box(4.8, 0.12, 0.2, trim, -2.9, 3.15, 0.08, root);
  box(0.12, 2.8, 0.2, trim, -5.25, 1.8, 0.08, root);
  box(0.12, 2.8, 0.2, trim, -0.55, 1.8, 0.08, root);
  box(0.06, 2.6, 0.12, trim, -2.9, 1.8, 0.08, root);
  box(4.9, 0.08, 0.5, std('#2a3048'), -2.9, 0.35, 0.25, root); // sill

  // glass door (where the camera walks in)
  const doorTex = interiorTexture(logo);
  doorTex.offset.set(0.3, 0);
  doorTex.repeat.set(0.35, 1);
  plane(1.5, 2.55, basic({ map: doorTex }), 1.1, 1.43, 0.02, root);
  box(1.75, 0.12, 0.22, trim, 1.1, 2.76, 0.08, root);
  box(0.12, 2.65, 0.22, trim, 0.28, 1.43, 0.08, root);
  box(0.12, 2.65, 0.22, trim, 1.92, 1.43, 0.08, root);
  box(0.05, 0.7, 0.08, std('#c9ced8', { rough: 0.25, metal: 0.9 }), 1.7, 1.35, 0.2, root);
  box(1.9, 0.05, 1.0, std('#2b2420', { rough: 1 }), 1.1, 0.175, 0.7, root); // mat
  // invisible hit box over the doorway: click it to walk in
  const entrance = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 2.8, 0.6),
    new THREE.MeshBasicMaterial({ visible: false }),
  );
  entrance.position.set(1.1, 1.45, 0.3);
  entrance.userData.enter = true;
  root.add(entrance);
  // canopy with downlight
  box(2.4, 0.1, 1.2, std('#11141c', { rough: 0.4, metal: 0.5 }), 1.1, 3.0, 0.6, root);
  plane(1.6, 0.6, basic({ color: '#ffe2b8' }), 1.1, 2.945, 0.6, root).rotation.x = Math.PI / 2;

  // side window
  plane(2.4, 2.2, basic({ map: interiorTexture(null), color: '#d8c9e8' }), 3.9, 2.0, 0.02, root);
  box(2.6, 0.12, 0.2, trim, 3.9, 0.85, 0.08, root);
  box(2.6, 0.12, 0.2, trim, 3.9, 3.15, 0.08, root);
  box(0.12, 2.4, 0.2, trim, 2.65, 2.0, 0.08, root);
  box(0.12, 2.4, 0.2, trim, 5.15, 2.0, 0.08, root);

  // sign board with the logo (+ violet/cyan backlight)
  const glowV = glowTexture('#8b5cff');
  const glowW = glowTexture('#ffd29a');
  plane(13, 3.6, basic({ map: glowV, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }), 0, 4.1, 0.03, root);
  box(10.8, 1.45, 0.25, std('#0b0e18', { rough: 0.5 }), 0, 4.15, 0.2, root);
  plane(10.6, 1.49, basic({ map: signTexture(logo) }), 0, 4.15, 0.33, root);
  box(10.6, 0.04, 0.05, basic({ color: '#8b5cff' }), 0, 3.43, 0.3, root);
  box(10.6, 0.04, 0.05, basic({ color: '#22d3ee' }), 0, 4.87, 0.3, root);

  // planters by the door
  for (const px of [-0.15, 2.35]) {
    box(0.5, 0.6, 0.5, std('#2a2f3e', { rough: 0.7 }), px, 0.45, 0.6, root);
    const bush = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), std('#264d36', { rough: 0.9 }));
    bush.position.set(px, 1.0, 0.6);
    bush.scale.y = 1.3;
    root.add(bush);
  }

  // neighbours
  const nL = facadeTexture({ seed: 2, w: 768, h: 1024, cols: 4, rows: 5, lit: 0.4, base: '#141824' });
  box(10.7, 13, 9, std('#151a27', { rough: 0.9 }), -11.7, 6.5, -5, root);
  plane(10.7, 13, std('#ffffff', { rough: 0.85, extra: { map: nL, emissive: '#ffffff', emissiveMap: nL, emissiveIntensity: 0.3 } }), -11.7, 6.5, -0.49, root);
  const nR = facadeTexture({ seed: 9, w: 768, h: 896, cols: 4, rows: 4, lit: 0.35, base: '#171b29' });
  box(9.7, 11, 9, std('#171b29', { rough: 0.9 }), 11.2, 5.5, -5, root);
  plane(9.7, 11, std('#ffffff', { rough: 0.85, extra: { map: nR, emissive: '#ffffff', emissiveMap: nR, emissiveIntensity: 0.3 } }), 11.2, 5.5, -0.49, root);
  box(20, 18, 9, std('#10131d', { rough: 0.9 }), -27, 9, -9, root);
  box(18, 15, 9, std('#10131d', { rough: 0.9 }), 26, 7.5, -9, root);

  // street lamps
  const glowLamp = glowTexture('#ffcf8a');
  lamp(-7.6, 3.8, root, glowLamp, !isMobile);
  lamp(7.4, 3.8, root, glowLamp, !isMobile);
  // warm spill on the pavement in front of the shop
  const spill = plane(9, 5, basic({ map: glowW, transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending }), -1.2, 0.17, 1.6, root);
  spill.rotation.x = -Math.PI / 2;

  return { scene, root, entrance };
}

/** load the logo SVG as an <img> (resolves null on failure) */
export function loadLogo(src = '/logo.svg') {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}
