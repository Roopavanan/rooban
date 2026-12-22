/**
 * The studio room: shell (floor, 2 walls, window) + the five section
 * objects. Units are metres. Room interior: x −5…5, z −5…5, h 3.2.
 * Back wall inner face is z = −5, left wall inner face is x = −5.
 */
import * as THREE from 'three';
import { box, cyl, std, shadows } from './props.js';
import {
  floorTexture,
  windowViewTexture,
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
  const wall = std('#1b2133', { rough: 0.92 });
  const wallL = std('#181d2e', { rough: 0.92 });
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

  // back wall with a window hole: x −3.2…0, y 1.05…2.85
  const wz = -5.1;
  box(2.0, H, 0.2, wall, -4.2, H / 2, wz, root);
  box(5.0, H, 0.2, wall, 2.5, H / 2, wz, root);
  box(3.2, 1.05, 0.2, wall, -1.6, 0.525, wz, root);
  box(3.2, H - 2.85, 0.2, wall, -1.6, (H + 2.85) / 2, wz, root);
  // left wall
  box(0.2, H, 10, wallL, -5.1, H / 2, 0, root);
  // crisp top caps + baseboards
  box(10.2, 0.03, 0.22, trim, -0.1, H + 0.015, wz, root);
  box(0.22, 0.03, 10, trim, -5.1, H + 0.015, 0, root);
  box(10, 0.09, 0.02, trim, 0, 0.045, -4.99, root);
  box(0.02, 0.09, 10, trim, -4.99, 0.045, 0, root);
  // LED cove strips (neon accent)
  box(9.9, 0.025, 0.03, basic({ color: '#7c5cff' }), 0.05, H - 0.08, -4.98, root);
  box(0.03, 0.025, 9.9, basic({ color: '#22c7e6' }), -4.98, H - 0.08, 0.05, root);

  // window
  const frame = std('#0c0e15', { rough: 0.35, metal: 0.6 });
  box(3.3, 0.07, 0.26, frame, -1.6, 1.05, wz, root);
  box(3.3, 0.07, 0.26, frame, -1.6, 2.85, wz, root);
  box(0.07, 1.86, 0.26, frame, -3.2, 1.95, wz, root);
  box(0.07, 1.86, 0.26, frame, 0, 1.95, wz, root);
  box(0.04, 1.8, 0.06, frame, -1.6, 1.95, wz, root);
  box(3.4, 0.04, 0.3, trim, -1.6, 1.05, -4.93, root);
  const view = new THREE.Mesh(new THREE.PlaneGeometry(3.5, 2.15), basic({ map: windowViewTexture(), color: '#d9dcff' }));
  view.position.set(-1.6, 1.95, -5.24);
  root.add(view);
  const glass = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 1.8),
    new THREE.MeshStandardMaterial({ color: '#9fb6ff', roughness: 0.04, metalness: 0, transparent: true, opacity: 0.07, depthWrite: false }),
  );
  glass.position.set(-1.6, 1.95, -5.1);
  root.add(glass);
}

/* ---------- 01 desk + monitor ---------- */
function buildDesk(isMobile) {
  const g = new THREE.Group();
  g.position.set(-1.6, 0, -4.4);
  const wood = std('#5b3f2c', { rough: 0.45 });
  const metal = std('#121419', { rough: 0.4, metal: 0.8 });
  const dark = std('#14161d', { rough: 0.5 });

  const top = box(2.3, 0.05, 0.9, wood, 0, 0.745, 0, g);
  top.receiveShadow = true;
  box(0.05, 0.72, 0.8, metal, -1.08, 0.36, 0, g);
  box(0.05, 0.72, 0.8, metal, 1.08, 0.36, 0, g);
  box(2.1, 0.05, 0.03, metal, 0, 0.62, -0.38, g);

  // monitor (screen centre ≈ world −1.6, 1.22, −4.54)
  box(0.34, 0.015, 0.22, metal, 0, 0.778, -0.2, g);
  box(0.05, 0.42, 0.04, metal, 0, 0.98, -0.24, g);
  box(1.36, 0.8, 0.04, dark, 0, 1.22, -0.16, g);
  const screen = createMonitorScreen();
  const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.74), basic({ map: screen.texture }));
  screenMesh.position.set(0, 1.22, -0.138);
  g.add(screenMesh);

  // keyboard, mouse, notebook, mug
  box(0.62, 0.022, 0.19, std('#1d2130', { rough: 0.6 }), 0, 0.781, 0.14, g);
  box(0.58, 0.004, 0.15, std('#2e3450', { rough: 0.8 }), 0, 0.794, 0.14, g);
  box(0.065, 0.028, 0.11, dark, 0.46, 0.784, 0.16, g);
  box(0.24, 0.016, 0.32, std('#c9c0ae', { rough: 0.9 }), -0.62, 0.778, 0.06, g).rotation.y = 0.25;
  cyl(0.042, 0.038, 0.1, std('#e9e3d7', { rough: 0.5 }), -0.88, 0.82, 0.18, g, 16);
  // speakers
  box(0.14, 0.24, 0.16, dark, -0.86, 0.89, -0.22, g);
  box(0.14, 0.24, 0.16, dark, 0.86, 0.89, -0.22, g);
  cyl(0.045, 0.045, 0.01, std('#2b3046', { rough: 0.4 }), -0.86, 0.9, -0.139, g, 16).rotation.x = Math.PI / 2;
  cyl(0.045, 0.045, 0.01, std('#2b3046', { rough: 0.4 }), 0.86, 0.9, -0.139, g, 16).rotation.x = Math.PI / 2;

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
  return { group: g, screen };
}

/* ---------- 02 phone on tripod + ring light ---------- */
function buildTripod() {
  const g = new THREE.Group();
  g.position.set(1.9, 0, -1.4);
  g.rotation.y = 0.5;
  const metal = std('#16181e', { rough: 0.35, metal: 0.8 });
  const hub = new THREE.Vector3(0, 0.86, 0);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.4;
    legBetween(hub, new THREE.Vector3(Math.cos(a) * 0.38, 0, Math.sin(a) * 0.38), 0.014, metal, g);
  }
  cyl(0.03, 0.03, 0.06, metal, 0, 0.86, 0, g, 12);
  cyl(0.012, 0.012, 0.6, metal, 0, 1.15, 0, g, 8);
  const ringY = 1.42;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.024, 12, 56), basic({ color: '#fff1dc' }));
  ring.position.set(0, ringY, 0);
  g.add(ring);
  const glow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.3, 1.3),
    new THREE.MeshBasicMaterial({ map: glowTexture('#ffe9c9'), transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }),
  );
  glow.position.set(0, ringY, -0.03);
  g.add(glow);
  // phone in a holder at the ring centre, screen facing +z
  box(0.03, 0.05, 0.03, metal, 0, ringY - 0.15, 0, g);
  box(0.12, 0.24, 0.014, std('#0b0c10', { rough: 0.3, metal: 0.4 }), 0, ringY, 0.01, g);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.108, 0.222), basic({ map: phoneScreenTexture() }));
  scr.position.set(0, ringY, 0.018);
  g.add(scr);
  shadows(g, true, false);
  ring.castShadow = glow.castShadow = scr.castShadow = false;
  return { group: g, ringWorld: new THREE.Vector3(1.9, ringY, -1.4) };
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

/* ---------- 05 neon RVN sign + door ---------- */
function buildEntrance() {
  const g = new THREE.Group();
  // sign
  const sign = new THREE.Group();
  sign.position.set(-4.97, 2.1, 1.5);
  sign.rotation.y = Math.PI / 2;
  box(1.66, 0.64, 0.02, std('#0b0d16', { rough: 0.75, metal: 0 }), 0, 0, 0, sign);
  const glow = new THREE.Mesh(
    new THREE.PlaneGeometry(3.4, 1.8),
    new THREE.MeshBasicMaterial({ map: glowTexture('#8b5cff'), transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }),
  );
  glow.position.z = 0.012;
  sign.add(glow);
  const neon = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.6), basic({ map: neonTexture(), transparent: true, depthWrite: false }));
  neon.position.z = 0.022;
  sign.add(neon);
  g.add(sign);

  // door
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
  g.add(door);
  // doormat
  box(0.9, 0.012, 0.55, std('#2b2420', { rough: 1 }), -4.55, 0.006, 3.0, g).rotation.y = Math.PI / 2;
  return { group: g, neon, glow };
}

/* ------------------------------------------------------------------ */
export function buildRoom({ isMobile }) {
  const root = new THREE.Group();
  buildShell(root);

  const desk = buildDesk(isMobile);
  const tripod = buildTripod();
  const board = buildWhiteboard();
  const shelf = buildShelfWall(isMobile);
  const entrance = buildEntrance();
  root.add(desk.group, tripod.group, board.group, shelf.frames, shelf.decor, entrance.group);

  const sections = {
    websites: desk.group,
    reels: tripod.group,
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

  return { root, sections, monitor: desk.screen, ringWorld: tripod.ringWorld, tick };
}
