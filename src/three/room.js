/**
 * The studio room: shell (floor, 4 walls, ceiling, posters) + the five section
 * objects. Units are metres. Room interior: x −5…5, z −5…5, h 3.2.
 * Back wall inner face is z = −5, left wall inner face is x = −5.
 */
import * as THREE from 'three';
import { box, cyl, std, shadows, factories } from './props.js';
import { decor } from '../content.js';
import {
  floorTexture,
  codeScreenTexture,
  createMonitorScreen,
  whiteboardTexture,
  processFrames,
  neonTexture,
  glowTexture,
  phoneScreenTexture,
} from './textures.js';

const H = 3.2;
const basic = (o) => new THREE.MeshBasicMaterial({ toneMapped: false, ...o });

function legBetween(a, b, r, mat, parent) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 8), mat);
  m.position.copy(a).addScaledVector(dir, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  parent.add(m);
  return m;
}

/* ------------------------------------------------------------------ */
function buildShell(root) {
  const wall = std('#262e47', { rough: 0.92 });
  const wallL = std('#222a41', { rough: 0.92 });
  const trim = std('#2a3150', { rough: 0.6 });
  const slab = std('#0d1018', { rough: 0.8 });

  // floor slab + plank surface
  box(10.2, 0.24, 10.2, slab, -0.1, -0.12, -0.1, root).receiveShadow = true;
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 10),
    std('#ffffff', { rough: 0.62, extra: { map: floorTexture() } }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0.001;
  floor.receiveShadow = true;
  root.add(floor);

  // back wall (solid; posters hang above the desk)
  const wz = -5.1;
  box(10.4, H, 0.2, wall, 0, H / 2, wz, root);
  // left, right and front walls (closed room)
  box(0.2, H, 10.4, wallL, -5.1, H / 2, 0, root);
  box(0.2, H, 10.4, wallL, 5.1, H / 2, 0, root);
  box(10.4, H, 0.2, wall, 0, H / 2, 5.1, root);
  // ceiling with recessed lights
  box(10.4, 0.2, 10.4, std('#323a58', { rough: 0.95 }), 0, H + 0.1, 0, root);
  const downlight = basic({ color: '#ffe6c4' });
  const rim = std('#2a3046', { rough: 0.4, metal: 0.6 });
  for (const x of [-2.6, 0, 2.6])
    for (const z of [-2.4, 0.6, 3.4]) {
      const d = new THREE.Mesh(new THREE.CircleGeometry(0.09, 20), downlight);
      d.rotation.x = Math.PI / 2;
      d.position.set(x, H - 0.002, z);
      root.add(d);
      const r = new THREE.Mesh(new THREE.RingGeometry(0.09, 0.13, 24), rim);
      r.rotation.x = Math.PI / 2;
      r.position.set(x, H - 0.003, z);
      root.add(r);
    }
  // baseboards
  box(10, 0.09, 0.02, trim, 0, 0.045, -4.99, root);
  box(0.02, 0.09, 10, trim, -4.99, 0.045, 0, root);
  box(0.02, 0.09, 10, trim, 4.99, 0.045, 0, root);
  box(10, 0.09, 0.02, trim, 0, 0.045, 4.99, root);
  // LED cove strips under the ceiling (neon accent)
  box(9.9, 0.025, 0.03, basic({ color: '#7c5cff' }), 0, H - 0.08, -4.98, root);
  box(9.9, 0.025, 0.03, basic({ color: '#7c5cff' }), 0, H - 0.08, 4.98, root);
  box(0.03, 0.025, 9.9, basic({ color: '#22c7e6' }), -4.98, H - 0.08, 0, root);
  box(0.03, 0.025, 9.9, basic({ color: '#22c7e6' }), 4.98, H - 0.08, 0, root);

  buildPosters(root);
}

/* ---------- framed wall posters (images from content.js → decor.posters) ---------- */
const WALLS = {
  // position from [u, y] along the wall, and the rotation that faces into the room
  back: ([u, y], d) => ({ p: [u, y, -5 + d], ry: 0 }),
  front: ([u, y], d) => ({ p: [u, y, 5 - d], ry: Math.PI }),
  left: ([u, y], d) => ({ p: [-5 + d, y, u], ry: Math.PI / 2 }),
  right: ([u, y], d) => ({ p: [5 - d, y, u], ry: -Math.PI / 2 }),
};
function buildPosters(root) {
  const frame = std('#0c0e15', { rough: 0.35, metal: 0.6 });
  const loader = new THREE.TextureLoader();
  for (const p of decor.posters) {
    const place = WALLS[p.wall];
    if (!place) continue;
    const [w, h] = p.size;
    const g = new THREE.Group();
    const { p: pos, ry } = place(p.at, 0);
    g.position.set(...pos);
    g.rotation.y = ry;
    box(w + 0.06, h + 0.06, 0.03, frame, 0, 0, 0.015, g);
    // dimmed a little so the prints sit in the room's light instead of glowing
    const mat = basic({ color: '#1a1d2a' });
    loader.load(p.src, (t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      mat.map = t;
      mat.color.set('#cfd0dc');
      mat.needsUpdate = true;
    });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.z = 0.032;
    g.add(m);
    root.add(g);
  }
}

/* ---------- 01 desk + monitor ---------- */
function buildDesk(isMobile) {
  const g = new THREE.Group();
  g.position.set(-1.6, 0, -4.4);
  const wood = std('#5b3f2c', { rough: 0.45 });
  const metal = std('#121419', { rough: 0.4, metal: 0.8 });
  const dark = std('#14161d', { rough: 0.5 });

  const top = box(3.0, 0.05, 0.9, wood, 0, 0.745, 0, g);
  top.receiveShadow = true;
  box(0.05, 0.72, 0.8, metal, -1.43, 0.36, 0, g);
  box(0.05, 0.72, 0.8, metal, 1.43, 0.36, 0, g);
  box(2.8, 0.05, 0.03, metal, 0, 0.62, -0.38, g);

  // monitor (screen centre ≈ world −1.6, 1.22, −4.54)
  box(0.34, 0.015, 0.22, metal, 0, 0.778, -0.2, g);
  box(0.05, 0.42, 0.04, metal, 0, 0.98, -0.24, g);
  box(1.36, 0.8, 0.04, dark, 0, 1.22, -0.16, g);
  const screen = createMonitorScreen();
  const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.74), basic({ map: screen.texture }));
  screenMesh.position.set(0, 1.22, -0.138);
  g.add(screenMesh);

  // second monitor (code editor), angled in on the left
  const mon2 = new THREE.Group();
  mon2.position.set(-1.05, 0, -0.14);
  mon2.rotation.y = 0.32;
  g.add(mon2);
  box(0.28, 0.015, 0.18, metal, 0, 0.778, -0.04, mon2);
  box(0.045, 0.34, 0.035, metal, 0, 0.94, -0.07, mon2);
  box(0.96, 0.57, 0.035, dark, 0, 1.13, -0.03, mon2);
  const code = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.53), basic({ map: codeScreenTexture(), color: '#e4e8ff' }));
  code.position.set(0, 1.13, -0.011);
  mon2.add(code);

  // keyboard, mouse, mug
  box(0.62, 0.022, 0.19, std('#1d2130', { rough: 0.6 }), 0, 0.781, 0.14, g);
  box(0.58, 0.004, 0.15, std('#2e3450', { rough: 0.8 }), 0, 0.794, 0.14, g);
  box(0.065, 0.028, 0.11, dark, 0.46, 0.784, 0.16, g);
  cyl(0.042, 0.038, 0.1, std('#e9e3d7', { rough: 0.5 }), -0.82, 0.82, 0.22, g, 16);
  // speaker (right)
  box(0.14, 0.24, 0.16, dark, 0.86, 0.89, -0.22, g);
  cyl(0.045, 0.045, 0.01, std('#2b3046', { rough: 0.4 }), 0.86, 0.9, -0.139, g, 16).rotation.x = Math.PI / 2;

  // game console standing on the right end of the desk + a controller
  const ps = new THREE.Group();
  ps.position.set(1.3, 0.77, -0.16);
  ps.rotation.y = -0.35;
  g.add(ps);
  const shellM = std('#eef0f4', { rough: 0.35 });
  const coreM = std('#0d0e12', { rough: 0.3, metal: 0.3 });
  cyl(0.07, 0.075, 0.012, coreM, 0, 0.006, 0, ps, 24);
  box(0.06, 0.36, 0.23, coreM, 0, 0.192, 0, ps);
  const shL = box(0.018, 0.4, 0.26, shellM, -0.042, 0.205, 0, ps);
  const shR = box(0.018, 0.4, 0.26, shellM, 0.042, 0.205, 0, ps);
  shL.rotation.z = 0.05;
  shR.rotation.z = -0.05;
  const blue = basic({ color: '#4f8dff' });
  box(0.004, 0.3, 0.004, blue, -0.03, 0.2, 0.118, ps);
  box(0.004, 0.3, 0.004, blue, 0.03, 0.2, 0.118, ps);
  const pad = new THREE.Group();
  pad.position.set(-0.45, 0.772, 0.24);
  pad.rotation.y = 0.35;
  g.add(pad);
  box(0.13, 0.03, 0.065, shellM, 0, 0.015, 0, pad);
  for (const s of [-1, 1]) {
    const grip = box(0.045, 0.03, 0.08, shellM, s * 0.065, 0.013, 0.035, pad);
    grip.rotation.y = s * -0.35;
    cyl(0.011, 0.011, 0.012, coreM, s * 0.03, 0.034, 0.018, pad, 12);
  }
  box(0.055, 0.004, 0.032, coreM, 0, 0.031, -0.01, pad);
  box(0.035, 0.003, 0.004, blue, 0, 0.031, 0.01, pad);

  // desk lamp (warm) on the right
  const lampM = std('#1b1d24', { rough: 0.35, metal: 0.7 });
  cyl(0.08, 0.09, 0.02, lampM, 0.98, 0.78, -0.12, g, 20);
  legBetween(new THREE.Vector3(0.98, 0.78, -0.12), new THREE.Vector3(0.92, 1.2, -0.2), 0.012, lampM, g);
  legBetween(new THREE.Vector3(0.92, 1.2, -0.2), new THREE.Vector3(0.78, 1.32, 0.02), 0.012, lampM, g);
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.13, 20, 1, true), std('#1b1d24', { rough: 0.4, metal: 0.7, extra: { side: THREE.DoubleSide } }));
  head.position.set(0.76, 1.29, 0.04);
  head.rotation.x = 0.35;
  g.add(head);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.032, 12, 8), basic({ color: '#ffd08a' }));
  bulb.position.set(0.755, 1.255, 0.055);
  g.add(bulb);

  shadows(g, !isMobile, false);
  top.receiveShadow = true;
  screenMesh.castShadow = false;
  code.castShadow = false;
  return { group: g, screen };
}

/* ---------- 02 filming set against the right wall (x = +5) ---------- */
function onAirTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 160;
  const x = c.getContext('2d');
  x.fillStyle = '#1a0a0e';
  x.fillRect(0, 0, 512, 160);
  x.font = '800 92px Manrope, system-ui, sans-serif';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.shadowColor = '#ff3355';
  x.shadowBlur = 30;
  x.fillStyle = '#ff5a6e';
  x.fillText('ON AIR', 256, 86);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function buildFilmSet(isMobile) {
  const g = new THREE.Group(); // world coords; set centred at z = 1.6
  const Z = 1.6;
  const metal = std('#16181e', { rough: 0.35, metal: 0.8 });

  // backdrop: acoustic panels on the wall
  const back = new THREE.Group();
  back.position.set(4.985, 0, Z);
  back.rotation.y = -Math.PI / 2; // faces −x, into the room
  box(3.0, 2.3, 0.03, std('#241f38', { rough: 0.95 }), 0, 1.45, 0, back);
  const panelA = std('#3a2f5c', { rough: 0.95 });
  const panelB = std('#1f2a44', { rough: 0.95 });
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 3; j++) box(0.62, 0.62, 0.06, (i + j) % 2 ? panelA : panelB, -1.07 + i * 0.715, 0.65 + j * 0.72, 0.04, back);
  box(3.04, 0.02, 0.02, basic({ color: '#22d3ee' }), 0, 2.61, 0.03, back);
  box(3.04, 0.02, 0.02, basic({ color: '#8b5cff' }), 0, 0.29, 0.03, back);
  const onAir = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.28), basic({ map: onAirTexture() }));
  onAir.position.set(0, 2.88, 0.03);
  back.add(onAir);
  g.add(back);

  // table + chair (the creator sits with the backdrop behind them)
  const wood = std('#5b3f2c', { rough: 0.45 });
  box(0.7, 0.04, 1.2, wood, 3.7, 0.74, Z, g);
  for (const dz of [-0.52, 0.52]) box(0.05, 0.72, 0.05, metal, 3.7, 0.36, Z + dz, g);
  // podcast mic on a boom + laptop + mug
  cyl(0.06, 0.07, 0.03, metal, 3.55, 0.775, Z - 0.32, g, 16);
  legBetween(new THREE.Vector3(3.55, 0.79, Z - 0.32), new THREE.Vector3(3.8, 1.1, Z - 0.15), 0.012, metal, g);
  const mic = cyl(0.035, 0.035, 0.16, std('#0f1015', { rough: 0.35, metal: 0.5 }), 3.86, 1.12, Z - 0.1, g, 14);
  mic.rotation.z = 0.9;
  box(0.24, 0.015, 0.34, std('#c9ced8', { rough: 0.3, metal: 0.8 }), 3.62, 0.768, Z + 0.25, g);
  const lid = box(0.015, 0.22, 0.34, std('#c9ced8', { rough: 0.3, metal: 0.8 }), 3.52, 0.88, Z + 0.25, g);
  lid.rotation.z = 0.25;
  cyl(0.04, 0.036, 0.1, std('#e9e3d7', { rough: 0.5 }), 3.82, 0.81, Z + 0.45, g, 14);
  const chair = factories.chair();
  chair.position.set(4.4, 0, Z);
  chair.rotation.y = -Math.PI / 2;
  g.add(chair);

  // phone on tripod + ring light, facing the chair (+x)
  const rig = new THREE.Group();
  rig.position.set(2.3, 0, Z);
  rig.rotation.y = Math.PI / 2;
  const hub = new THREE.Vector3(0, 0.86, 0);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.4;
    legBetween(hub, new THREE.Vector3(Math.cos(a) * 0.38, 0, Math.sin(a) * 0.38), 0.014, metal, rig);
  }
  cyl(0.012, 0.012, 0.6, metal, 0, 1.15, 0, rig, 8);
  const ringY = 1.32;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.024, 12, 56), basic({ color: '#fff1dc' }));
  ring.position.set(0, ringY, 0);
  rig.add(ring);
  const glow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.3, 1.3),
    new THREE.MeshBasicMaterial({ map: glowTexture('#ffe9c9'), transparent: true, opacity: 0.3, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, side: THREE.DoubleSide }),
  );
  glow.position.set(0, ringY, -0.03);
  rig.add(glow);
  box(0.12, 0.24, 0.014, std('#0b0c10', { rough: 0.3, metal: 0.4 }), 0, ringY, 0.01, rig);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.108, 0.222), basic({ map: phoneScreenTexture() }));
  scr.position.set(0, ringY, 0.018);
  rig.add(scr);
  // the back of the phone also shows a little live preview, so you see it from the room
  const scrBack = scr.clone();
  scrBack.rotation.y = Math.PI;
  scrBack.position.z = 0.002;
  rig.add(scrBack);
  g.add(rig);

  // two softbox lights aimed at the chair
  const softWhite = basic({ color: '#fff6ea' });
  const softBody = std('#121318', { rough: 0.6 });
  const aim = new THREE.Vector3(4.3, 1.15, Z);
  for (const dz of [-1.35, 1.35]) {
    const st = new THREE.Group();
    st.position.set(2.95, 0, Z + dz);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      legBetween(new THREE.Vector3(0, 0.5, 0), new THREE.Vector3(Math.cos(a) * 0.3, 0, Math.sin(a) * 0.3), 0.012, metal, st);
    }
    cyl(0.014, 0.014, 1.3, metal, 0, 1.15, 0, st, 8);
    const head = new THREE.Group();
    head.position.set(0, 1.75, 0);
    const bodyM = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.12, 0.38, 4, 1, true), softBody);
    bodyM.material.side = THREE.DoubleSide;
    bodyM.rotation.x = Math.PI / 2;
    bodyM.rotation.y = Math.PI / 4;
    head.add(bodyM);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.58), softWhite);
    face.position.z = 0.19;
    head.add(face);
    st.add(head);
    g.add(st);
    head.lookAt(aim);
  }

  shadows(g, !isMobile, false);
  ring.castShadow = glow.castShadow = scr.castShadow = scrBack.castShadow = false;
  return { group: g };
}

/* ---------- 03 whiteboard on the left wall ---------- */
function buildWhiteboard() {
  const g = new THREE.Group();
  g.position.set(-4.97, 1.6, -1.6);
  g.rotation.y = Math.PI / 2;
  const alu = std('#b9bfca', { rough: 0.3, metal: 0.9 });
  box(2.66, 1.46, 0.03, std('#d9dde3', { rough: 0.5 }), 0, 0, 0.0, g);
  const board = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.4), std('#ffffff', { rough: 0.32, extra: { map: whiteboardTexture() } }));
  board.position.z = 0.017;
  g.add(board);
  box(2.7, 0.035, 0.04, alu, 0, 0.73, 0.02, g);
  box(2.7, 0.035, 0.04, alu, 0, -0.73, 0.02, g);
  box(0.035, 1.46, 0.04, alu, -1.335, 0, 0.02, g);
  box(0.035, 1.46, 0.04, alu, 1.335, 0, 0.02, g);
  box(1.0, 0.025, 0.09, alu, 0.6, -0.77, 0.05, g);
  ['#1e4fd8', '#d8322f', '#138a52'].forEach((c, i) => {
    const m = cyl(0.012, 0.012, 0.13, std(c, { rough: 0.5 }), 0.3 + i * 0.12, -0.745, 0.06, g, 8);
    m.rotation.z = Math.PI / 2;
  });
  return { group: g };
}

/* ---------- 04 framed process boards + shelf wall ---------- */
function buildShelfWall(isMobile) {
  const decor = new THREE.Group();
  const frames = new THREE.Group();
  const cx = 2.75;
  const textures = processFrames();
  const wood = std('#1c1511', { rough: 0.5 });
  textures.forEach((t, i) => {
    const x = cx - 1.17 + i * 0.78;
    box(0.66, 0.84, 0.035, wood, x, 2.1, -4.98, frames);
    const p = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.75), std('#ffffff', { rough: 0.6, extra: { map: t } }));
    p.position.set(x, 2.1, -4.96);
    frames.add(p);
  });

  // shelf with books
  const shelfWood = std('#5b3f2c', { rough: 0.45 });
  box(3.4, 0.04, 0.3, shelfWood, cx, 1.36, -4.85, decor);
  const r = ((s) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646)(9);
  const bookCols = ['#8b5cff', '#22d3ee', '#e9e3d7', '#f59e0b', '#2f3a66', '#d8322f', '#3a4060'];
  let bx = cx - 1.6;
  while (bx < cx + 0.4) {
    const w = 0.03 + r() * 0.05;
    const h = 0.18 + r() * 0.12;
    box(w, h, 0.2, std(bookCols[Math.floor(r() * bookCols.length)], { rough: 0.8 }), bx + w / 2, 1.38 + h / 2, -4.86, decor);
    bx += w + 0.004;
  }
  // small trophy-ish monogram block + succulent on the shelf
  box(0.36, 0.2, 0.06, std('#c9ced8', { rough: 0.25, metal: 0.9 }), cx + 0.95, 1.48, -4.86, decor);
  cyl(0.06, 0.05, 0.08, std('#c9c2b6'), cx + 1.4, 1.42, -4.85, decor, 12);
  const succ = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), std('#3f9a5e'));
  succ.position.set(cx + 1.4, 1.5, -4.85);
  decor.add(succ);

  // low cabinet
  const cab = std('#20263a', { rough: 0.6 });
  box(2.8, 0.62, 0.45, cab, cx - 0.1, 0.33, -4.75, decor);
  box(2.84, 0.03, 0.47, shelfWood, cx - 0.1, 0.655, -4.75, decor);
  for (let i = 0; i < 3; i++) box(0.012, 0.5, 0.005, std('#0d1018'), cx - 0.1 - 0.93 + i * 0.93, 0.33, -4.524, decor);
  // turntable-ish speaker on the cabinet
  box(0.42, 0.08, 0.32, std('#121419', { rough: 0.4 }), cx - 0.9, 0.71, -4.72, decor);
  cyl(0.13, 0.13, 0.01, std('#0a0a0c', { rough: 0.3 }), cx - 0.9, 0.755, -4.72, decor, 28);

  shadows(decor, !isMobile, true);
  return { frames, decor };
}

/* ---------- 05 neon logo above the sofa (front wall, z = +5) ---------- */
function buildNeon(logo) {
  const g = new THREE.Group();
  const sign = new THREE.Group();
  sign.position.set(-0.6, 2.2, 4.97);
  sign.rotation.y = Math.PI; // faces −z, into the room
  box(1.86, 0.72, 0.02, std('#0b0d16', { rough: 0.75, metal: 0 }), 0, 0, 0, sign);
  const glow = new THREE.Mesh(
    new THREE.PlaneGeometry(3.8, 2.0),
    new THREE.MeshBasicMaterial({ map: glowTexture('#8b5cff'), transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }),
  );
  glow.position.z = 0.012;
  sign.add(glow);
  const neon = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.675), basic({ map: neonTexture(logo), transparent: true, depthWrite: false }));
  neon.position.z = 0.022;
  sign.add(neon);
  g.add(sign);
  return { group: g, neon, glow };
}

function exitTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 96;
  const x = c.getContext('2d');
  x.fillStyle = '#0d3b22';
  x.fillRect(0, 0, 256, 96);
  x.font = '800 54px Manrope, system-ui, sans-serif';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillStyle = '#7dffb0';
  x.shadowColor = '#3dff8a';
  x.shadowBlur = 16;
  x.fillText('EXIT', 128, 52);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/* exit door on the left wall (x = −5): click to walk back out to the street */
function buildExitDoor() {
  const g = new THREE.Group();
  const door = new THREE.Group();
  door.position.set(-4.975, 0, 3.0);
  door.rotation.y = Math.PI / 2;
  const frame = std('#0f1118', { rough: 0.5, metal: 0.4 });
  box(1.0, 2.22, 0.05, std('#3a2c24', { rough: 0.55 }), 0, 1.11, 0.0, door);
  box(0.08, 2.3, 0.08, frame, -0.54, 1.15, 0.01, door);
  box(0.08, 2.3, 0.08, frame, 0.54, 1.15, 0.01, door);
  box(1.16, 0.08, 0.08, frame, 0, 2.3, 0.01, door);
  for (const y of [0.55, 1.55]) box(0.72, 0.62, 0.012, std('#33271f', { rough: 0.6 }), 0, y, 0.03, door);
  cyl(0.02, 0.02, 0.14, std('#c9ced8', { rough: 0.25, metal: 0.9 }), 0.36, 1.05, 0.06, door, 10).rotation.z = Math.PI / 2;
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.16), basic({ map: exitTexture() }));
  sign.position.set(0, 2.55, 0.03);
  door.add(sign);
  g.add(door);
  box(0.9, 0.012, 0.55, std('#2b2420', { rough: 1 }), -4.55, 0.006, 3.0, g).rotation.y = Math.PI / 2;
  g.traverse((o) => (o.userData.exit = true));
  return { group: g };
}

/* ------------------------------------------------------------------ */
export function buildRoom({ isMobile, logo }) {
  const root = new THREE.Group();
  buildShell(root);

  const desk = buildDesk(isMobile);
  const film = buildFilmSet(isMobile);
  const board = buildWhiteboard();
  const shelf = buildShelfWall(isMobile);
  const entrance = buildNeon(logo);
  const exit = buildExitDoor();
  root.add(desk.group, film.group, board.group, shelf.frames, shelf.decor, entrance.group, exit.group);

  // contact also includes the sofa: app.js adds the sofa slot to this section once models load
  const sections = {
    websites: desk.group,
    reels: film.group,
    services: board.group,
    process: shelf.frames,
    contact: entrance.group,
  };
  Object.entries(sections).forEach(([id, obj]) => obj.traverse((o) => (o.userData.section = id)));

  let flicker = 0;
  function tick(t, dt) {
    // neon: gentle pulse + a rare flicker
    flicker -= dt;
    if (flicker < -4 - Math.random() * 6) flicker = 0.18;
    const f = flicker > 0 ? (Math.sin(t * 90) > 0 ? 0.55 : 1) : 1;
    entrance.neon.material.opacity = (0.92 + Math.sin(t * 2.2) * 0.06) * f;
    entrance.glow.material.opacity = (0.5 + Math.sin(t * 2.2) * 0.06) * f;
  }

  return { root, sections, exitDoor: exit.group, monitor: desk.screen, tick };
}
