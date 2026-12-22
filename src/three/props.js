/**
 * Procedural props built from primitives. Each slot factory returns a
 * Group whose origin sits on the floor, so a GLB model can replace it 1:1.
 */
import * as THREE from 'three';

export const std = (color, o = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: o.rough ?? 0.7, metalness: o.metal ?? 0, ...o.extra });

const geoCache = new Map();
function boxGeo(w, h, d) {
  const k = `${w}|${h}|${d}`;
  if (!geoCache.has(k)) geoCache.set(k, new THREE.BoxGeometry(w, h, d));
  return geoCache.get(k);
}

/** box helper: size + CENTER position */
export function box(w, h, d, mat, x = 0, y = 0, z = 0, parent) {
  const m = new THREE.Mesh(boxGeo(w, h, d), mat);
  m.position.set(x, y, z);
  if (parent) parent.add(m);
  return m;
}

export function cyl(rt, rb, h, mat, x = 0, y = 0, z = 0, parent, seg = 16) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
  m.position.set(x, y, z);
  if (parent) parent.add(m);
  return m;
}

export const shadows = (obj, cast = true, receive = false) => {
  obj.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = cast;
      o.receiveShadow = receive;
    }
  });
  return obj;
};

/* ------------------------------------------------------------------ */
/*  Slot factories (replaceable by GLB models)                          */
/* ------------------------------------------------------------------ */
export const factories = {
  chair() {
    const g = new THREE.Group();
    const fabric = std('#2a2f45', { rough: 0.85 });
    const metal = std('#111318', { rough: 0.4, metal: 0.8 });
    box(0.52, 0.08, 0.5, fabric, 0, 0.48, 0, g);
    box(0.5, 0.58, 0.07, fabric, 0, 0.82, -0.24, g).rotation.x = -0.12;
    cyl(0.03, 0.03, 0.36, metal, 0, 0.28, 0, g);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const leg = box(0.32, 0.03, 0.04, metal, Math.cos(a) * 0.16, 0.06, Math.sin(a) * 0.16, g);
      leg.rotation.y = -a;
      cyl(0.025, 0.025, 0.04, metal, Math.cos(a) * 0.3, 0.025, Math.sin(a) * 0.3, g, 8);
    }
    box(0.05, 0.04, 0.3, metal, -0.27, 0.66, 0, g);
    box(0.05, 0.04, 0.3, metal, 0.27, 0.66, 0, g);
    return g;
  },

  plant() {
    const g = new THREE.Group();
    cyl(0.2, 0.15, 0.42, std('#c9c2b6', { rough: 0.9 }), 0, 0.21, 0, g, 20);
    const leaf = std('#2f7a4b', { rough: 0.8 });
    const leaf2 = std('#3f9a5e', { rough: 0.8 });
    const lg = new THREE.SphereGeometry(0.22, 10, 8);
    [
      [0, 0.75, 0, 1.1],
      [0.14, 0.95, 0.06, 0.8],
      [-0.12, 1.05, -0.05, 0.75],
      [0.03, 1.18, 0.1, 0.6],
    ].forEach(([x, y, z, s], i) => {
      const m = new THREE.Mesh(lg, i % 2 ? leaf2 : leaf);
      m.position.set(x, y, z);
      m.scale.set(s, s * 1.25, s);
      g.add(m);
    });
    cyl(0.015, 0.02, 0.4, std('#3b2a1c'), 0, 0.55, 0, g, 6);
    return g;
  },

  sofa() {
    const g = new THREE.Group();
    const fab = std('#3a3f63', { rough: 0.9 });
    const fab2 = std('#454b75', { rough: 0.9 });
    box(2.0, 0.28, 0.9, fab, 0, 0.24, 0, g);
    box(2.0, 0.5, 0.2, fab, 0, 0.55, -0.35, g);
    box(0.2, 0.4, 0.9, fab, -0.95, 0.42, 0, g);
    box(0.2, 0.4, 0.9, fab, 0.95, 0.42, 0, g);
    box(0.84, 0.12, 0.66, fab2, -0.43, 0.44, 0.07, g);
    box(0.84, 0.12, 0.66, fab2, 0.43, 0.44, 0.07, g);
    const pillow = box(0.42, 0.34, 0.12, std('#8b5cff', { rough: 0.9 }), 0.55, 0.64, -0.2, g);
    pillow.rotation.z = 0.15;
    const legM = std('#15171c', { metal: 0.6, rough: 0.4 });
    [[-0.9, -0.35], [0.9, -0.35], [-0.9, 0.35], [0.9, 0.35]].forEach(([x, z]) => box(0.05, 0.1, 0.05, legM, x, 0.05, z, g));
    return g;
  },

  floorLamp() {
    const g = new THREE.Group();
    const metal = std('#1a1c22', { rough: 0.35, metal: 0.8 });
    cyl(0.18, 0.2, 0.03, metal, 0, 0.015, 0, g, 24);
    cyl(0.015, 0.015, 1.45, metal, 0, 0.74, 0, g, 8);
    const shade = cyl(0.13, 0.22, 0.26, std('#f2e6d0', { rough: 0.9, extra: { emissive: new THREE.Color('#ffb35c'), emissiveIntensity: 1.2, side: THREE.DoubleSide } }), 0, 1.55, 0, g, 24);
    shade.geometry = new THREE.CylinderGeometry(0.13, 0.22, 0.26, 24, 1, true);
    return g;
  },

  sideTable() {
    const g = new THREE.Group();
    cyl(0.28, 0.28, 0.04, std('#5a3d2b', { rough: 0.5 }), 0, 0.5, 0, g, 28);
    cyl(0.02, 0.02, 0.48, std('#15171c', { metal: 0.7, rough: 0.4 }), 0, 0.25, 0, g, 8);
    cyl(0.16, 0.18, 0.02, std('#15171c', { metal: 0.7, rough: 0.4 }), 0, 0.01, 0, g, 20);
    // a camera on the side table (creator detail)
    box(0.16, 0.1, 0.08, std('#0f1014', { rough: 0.5 }), -0.05, 0.57, 0, g);
    cyl(0.04, 0.04, 0.07, std('#1d1f26', { rough: 0.3, metal: 0.4 }), -0.05, 0.57, 0.07, g, 16).rotation.x = Math.PI / 2;
    return g;
  },

  rug() {
    const g = new THREE.Group();
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 340;
    const x = c.getContext('2d');
    x.fillStyle = '#1d2138';
    x.fillRect(0, 0, 512, 340);
    x.strokeStyle = 'rgba(139,92,255,.55)';
    x.lineWidth = 6;
    x.strokeRect(22, 22, 468, 296);
    x.strokeStyle = 'rgba(34,211,238,.35)';
    x.lineWidth = 2;
    x.strokeRect(40, 40, 432, 260);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.4), std('#ffffff', { rough: 1, extra: { map: t } }));
    m.rotation.x = -Math.PI / 2;
    m.position.y = 0.006;
    g.add(m);
    return g;
  },
};
