/**
 * Numbered HTML hotspots pinned to 3D anchors. Each frame the anchor is
 * projected to screen space; hidden when behind the camera or off screen.
 */
import * as THREE from 'three';

export function createHotspots({ sections, onSelect, onHover }) {
  const root = document.getElementById('hotspots');
  const items = sections.map((s) => ({
    id: s.id,
    el: root.querySelector(`[data-hotspot="${s.id}"]`),
    anchor: new THREE.Vector3().fromArray(s.anchor),
    visible: false,
  }));
  const v = new THREE.Vector3();
  const camSpace = new THREE.Vector3();

  items.forEach((it) => {
    it.el.addEventListener('click', (e) => {
      e.stopPropagation();
      onSelect(it.id);
    });
    it.el.addEventListener('pointerenter', () => onHover(it.id));
    it.el.addEventListener('pointerleave', () => onHover(null));
  });

  let shown = false;
  return {
    show(on) {
      shown = on;
      root.classList.toggle('is-on', on);
    },
    setHover(id) {
      items.forEach((it) => it.el.classList.toggle('is-hover', it.id === id));
    },
    update(camera, w, h) {
      if (!shown) return;
      for (const it of items) {
        camSpace.copy(it.anchor).applyMatrix4(camera.matrixWorldInverse);
        v.copy(it.anchor).project(camera);
        const behind = camSpace.z > 0;
        const off = v.x < -1.05 || v.x > 1.05 || v.y < -1.05 || v.y > 1.05;
        const vis = !behind && !off;
        if (vis !== it.visible) {
          it.visible = vis;
          it.el.classList.toggle('is-hidden', !vis);
        }
        if (vis) {
          const x = (v.x * 0.5 + 0.5) * w;
          const y = (-v.y * 0.5 + 0.5) * h;
          it.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
        }
      }
    },
  };
}
