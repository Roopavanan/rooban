/**
 * Real loading progress from THREE.LoadingManager.
 * Every manual task (fonts, environment, room, shaders…) is registered
 * up front with itemStart, so the percentage never hits 100% early.
 */
import * as THREE from 'three';

export function createLoader(taskNames) {
  const btn = document.getElementById('enter');
  const label = btn.querySelector('.enter__label');
  const bar = btn.querySelector('.enter__bar i');
  const status = document.getElementById('load-status');
  const manager = new THREE.LoadingManager();
  let resolveDone;
  const done = new Promise((r) => (resolveDone = r));

  const nice = (url) =>
    ({ fonts: 'fonts', environment: 'lighting', room: 'room', shaders: 'materials' })[url] ||
    url.split('/').pop().replace(/\.(glb|gltf)$/, '');

  manager.onProgress = (url, loaded, total) => {
    const pct = Math.round((loaded / total) * 100);
    bar.style.transform = `scaleX(${loaded / total})`;
    label.textContent = `Loading studio… ${pct}%`;
    status.textContent = `Loading studio: ${pct}% (${nice(url)})`;
  };
  manager.onLoad = () => {
    bar.style.transform = 'scaleX(1)';
    resolveDone();
  };
  manager.onError = (url) => console.warn('[RVN] failed to load', url);

  taskNames.forEach((n) => manager.itemStart(n));

  return {
    manager,
    done,
    finish: (name) => manager.itemEnd(name),
    ready() {
      label.textContent = btn.dataset.label || 'Enter the studio';
      status.textContent = 'Studio ready.';
      btn.disabled = false;
      btn.classList.add('is-ready');
    },
  };
}
