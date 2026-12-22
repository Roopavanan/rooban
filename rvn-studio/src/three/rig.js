/**
 * Camera rig: limited orbit in overview, CatmullRom flights between poses,
 * a view offset so the focused object stays centred beside the info panel,
 * and a fade instead of a flight when the user prefers reduced motion.
 */
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const v3 = (a) => new THREE.Vector3().fromArray(a);

export function createRig({ camera, dom, limits, isMobile, reduced, fader, flightSeconds = 1.4 }) {
  const controls = new OrbitControls(camera, dom);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enablePan = false;
  controls.rotateSpeed = isMobile ? 0.5 : 0.6;
  controls.zoomSpeed = 0.7;
  controls.minAzimuthAngle = limits.minAzimuth;
  controls.maxAzimuthAngle = limits.maxAzimuth;
  controls.minPolarAngle = limits.minPolar;
  controls.maxPolarAngle = limits.maxPolar;
  controls.minDistance = isMobile ? limits.minDistance.mobile : limits.minDistance.desktop;
  controls.maxDistance = isMobile ? limits.maxDistance.mobile : limits.maxDistance.desktop;
  controls.enabled = false;

  const target = new THREE.Vector3();
  let flight = null;
  let hold = null; // fixed pose while a section is open
  const parallax = new THREE.Vector2();
  const parallaxNow = new THREE.Vector2();
  const offset = { x: 0, y: 0, tx: 0, ty: 0 };

  function setPose(pose) {
    camera.position.copy(v3(pose.position));
    target.copy(v3(pose.target));
    camera.lookAt(target);
    controls.target.copy(target);
  }

  function flyTo(pose, { onDone, onProgress, duration = flightSeconds } = {}) {
    const endPos = v3(pose.position);
    const endTgt = v3(pose.target);
    hold = null;
    controls.enabled = false;

    if (reduced) {
      // fade out → jump → fade in (no camera motion)
      fader.classList.add('is-on');
      flight = { fading: true };
      setTimeout(() => {
        camera.position.copy(endPos);
        target.copy(endTgt);
        camera.lookAt(target);
        controls.target.copy(target);
        onProgress?.(1);
        fader.classList.remove('is-on');
        flight = null;
        onDone?.();
      }, 260);
      return;
    }

    const start = camera.position.clone();
    const dist = start.distanceTo(endPos);
    const mid = start.clone().lerp(endPos, 0.5);
    mid.y += Math.min(2.2, dist * 0.16);
    // keep the arc inside the open side of the room, away from the walls
    mid.x = Math.max(mid.x, -3.6);
    mid.z = Math.max(mid.z, -3.2);
    flight = {
      curve: new THREE.CatmullRomCurve3([start, mid, endPos], false, 'centripetal'),
      fromTgt: target.clone(),
      toTgt: endTgt,
      t: 0,
      duration: Math.max(0.6, duration * Math.min(1.25, 0.7 + dist / 18)),
      onDone,
      onProgress,
    };
  }

  function holdPose(pose) {
    hold = { pos: v3(pose.position), tgt: v3(pose.target) };
  }

  function enableOrbit(on) {
    hold = null;
    controls.enabled = on;
    if (on) controls.target.copy(target);
  }

  function setPanelOffset(x, y) {
    offset.tx = x;
    offset.ty = y;
  }

  function setParallax(nx, ny) {
    parallax.set(nx, ny);
  }

  const right = new THREE.Vector3();
  const up = new THREE.Vector3();
  function update(dt, w, h) {
    // smoothly animated view offset (keeps object centred beside the panel)
    const k = reduced ? 1 : 1 - Math.exp(-dt * 6);
    offset.x += (offset.tx - offset.x) * k;
    offset.y += (offset.ty - offset.y) * k;
    if (Math.abs(offset.x) < 0.5 && Math.abs(offset.y) < 0.5 && offset.tx === 0 && offset.ty === 0) {
      if (camera.view?.enabled) camera.clearViewOffset();
    } else {
      camera.setViewOffset(w, h, offset.x, offset.y, w, h);
    }

    if (flight && !flight.fading) {
      flight.t = Math.min(1, flight.t + dt / flight.duration);
      const e = easeInOutCubic(flight.t);
      camera.position.copy(flight.curve.getPoint(e));
      target.lerpVectors(flight.fromTgt, flight.toTgt, e);
      camera.lookAt(target);
      flight.onProgress?.(flight.t);
      if (flight.t >= 1) {
        const done = flight.onDone;
        flight = null;
        controls.target.copy(target);
        done?.();
      }
      return;
    }
    if (hold) {
      // subtle pointer parallax while a section is open
      const pk = reduced ? 0 : 1;
      parallaxNow.lerp(parallax, 1 - Math.exp(-dt * 3));
      const dir = new THREE.Vector3().subVectors(hold.tgt, hold.pos).normalize();
      right.crossVectors(dir, camera.up).normalize();
      up.crossVectors(right, dir).normalize();
      camera.position
        .copy(hold.pos)
        .addScaledVector(right, parallaxNow.x * 0.09 * pk)
        .addScaledVector(up, parallaxNow.y * 0.05 * pk);
      camera.lookAt(hold.tgt);
      return;
    }
    if (controls.enabled) {
      controls.update();
      target.copy(controls.target);
    }
  }

  return {
    controls,
    setPose,
    flyTo,
    holdPose,
    enableOrbit,
    setPanelOffset,
    setParallax,
    update,
    get flying() {
      return !!flight;
    },
    currentPose: () => ({ position: camera.position.toArray(), target: target.toArray() }),
  };
}
