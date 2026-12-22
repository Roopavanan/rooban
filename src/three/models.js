/**
 * Loads optional CC0 GLB models into "slots" (see content.js → models).
 * Missing / broken file → procedural fallback, so the room never breaks.
 * Models compressed with `npm run models` use Meshopt + WebP.
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { factories, shadows } from './props.js';

function fit(obj, cfg) {
  const b = new THREE.Box3().setFromObject(obj);
  const size = b.getSize(new THREE.Vector3());
  let s = 1;
  if (cfg.height) s = cfg.height / (size.y || 1);
  else if (cfg.width) s = cfg.width / (Math.max(size.x, size.z) || 1);
  obj.scale.multiplyScalar(s);
  // centre on x/z, sit on the floor
  b.setFromObject(obj);
  const c = b.getCenter(new THREE.Vector3());
  obj.position.x -= c.x;
  obj.position.z -= c.z;
  obj.position.y -= b.min.y;
}

export function loadModels(slots, { manager, parent, castShadows }) {
  const loader = new GLTFLoader(manager);
  loader.setMeshoptDecoder(MeshoptDecoder);

  const place = (slot, obj) => {
    const holder = new THREE.Group();
    holder.add(obj);
    holder.position.fromArray(slot.position);
    holder.rotation.y = THREE.MathUtils.degToRad(slot.rotationY || 0);
    holder.name = `slot:${slot.slot}`;
    shadows(holder, castShadows, false);
    parent.add(holder);
    return holder;
  };
  const fallback = (slot) => {
    const f = factories[slot.slot];
    return f ? place(slot, f()) : null;
  };

  return Promise.all(
    slots.map(
      (slot) =>
        new Promise((resolve) => {
          if (!slot.file) return resolve(fallback(slot));
          loader.load(
            slot.file,
            (gltf) => {
              const model = gltf.scene;
              model.traverse((o) => {
                if (o.isMesh && o.material) {
                  o.material.envMapIntensity = 1;
                }
              });
              fit(model, slot);
              resolve(place(slot, model));
            },
            undefined,
            (err) => {
              console.warn(`[RVN] Model "${slot.file}" failed, using procedural ${slot.slot}.`, err?.message || err);
              resolve(fallback(slot));
            },
          );
        }),
    ),
  );
}
