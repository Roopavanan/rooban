/**
 * Camera rig.
 * - look mode (studio overview): stand still, drag to look around 360°,
 *   wheel / pinch zooms the field of view
 * - CatmullRom flights between poses ({ position, target, fov })
 * - view offset so the focused object stays centred beside the info panel
 * - a fade instead of a flight when the user prefers reduced motion
 */
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const v3 = (a) => new THREE.Vector3().fromArray(a);
const ROOM = { min: -4.2, max: 4.2, maxY: 2.6 }; // keep in-room flight arcs inside the walls/ceiling

export function createRig({ camera, dom, look, isMobile, reduced, fader, flightSeconds = 1.4 }) {
  const controls = new OrbitControls(camera, dom);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enablePan = false;
  controls.enableZoom = false; // zoom = field of view (below)
  controls.rotateSpeed = isMobile ? -0.45 : -0.35; // negative: drag the scene like a 360° photo
  controls.minDistance = controls.maxDistance = 0.05;
  // polar angle of the camera around a point just in front of it: looking up = polar > 90°
  controls.minPolarAngle = Math.PI / 2 - look.down;
  controls.maxPolarAngle = Math.PI / 2 + look.up;
  controls.enabled = false;

  const target = new THREE.Vector3();
  const dir = new THREE.Vector3();
  let flight = null;
  let hold = null; // fixed pose while a section is open
  const parallax = new THREE.Vector2();
  const parallaxNow = new THREE.Vector2();
  const offset = { x: 0, y: 0, tx: 0, ty: 0 };
  let lookFov = null; // user zoom in look mode

  function setFov(f) {
    if (f && Math.abs(camera.fov - f) > 1e-3) {
      camera.fov = f;
      camera.updateProjectionMatrix();
    }
  }

  function setPose(pose) {
    camera.position.copy(v3(pose.position));
    target.copy(v3(pose.target));
    camera.lookAt(target);
    controls.target.copy(target);
    setFov(pose.fov);
  }

  function flyTo(pose, { onDone, onProgress, duration = flightSeconds, arc = 1, inRoom = true } = {}) {
    const endPos = v3(pose.position);
    const endTgt = v3(pose.target);
    const endFov = pose.fov || camera.fov;
    hold = null;
    controls.enabled = false;

    if (reduced) {
      fader.classList.add('is-on');
      flight = { fading: true };
      setTimeout(() => {
        camera.position.copy(endPos);
        target.copy(endTgt);
        camera.lookAt(target);
        controls.target.copy(target);
        setFov(endFov);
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
    mid.y += Math.min(1.2, dist * 0.12) * arc;
    if (inRoom) {
      mid.x = THREE.MathUtils.clamp(mid.x, ROOM.min, ROOM.max);
      mid.z = THREE.MathUtils.clamp(mid.z, ROOM.min, ROOM.max);
      mid.y = Math.min(mid.y, ROOM.maxY);
    }
    flight = {
      curve: new THREE.CatmullRomCurve3([start, mid, endPos], false, 'centripetal'),
      fromTgt: target.clone(),
      toTgt: endTgt,
      fromFov: camera.fov,
      toFov: endFov,
      t: 0,
      duration: inRoom ? Math.max(0.8, duration * Math.min(1.2, 0.75 + dist / 12)) : duration,
      onDone,
      onProgress,
    };
  }

  function holdPose(pose) {
    hold = { pos: v3(pose.position), tgt: v3(pose.target) };
  }

  /** stand where we are and look around freely */
  function enableLook(on) {
    hold = null;
    controls.enabled = on;
    lookFov = on ? camera.fov : null;
    if (on) {
      dir.subVectors(target, camera.position).normalize();
      controls.target.copy(camera.position).addScaledVector(dir, 0.05);
      controls.update();
    }
  }

  // field-of-view zoom (wheel + pinch) while looking around
  dom.addEventListener(
    'wheel',
    (e) => {
      if (!controls.enabled) return;
      e.preventDefault();
      lookFov = THREE.MathUtils.clamp((lookFov ?? camera.fov) + e.deltaY * 0.03, look.minFov, look.maxFov);
    },
    { passive: false },
  );
  let pinch = null;
  dom.addEventListener('touchstart', (e) => {
    if (e.touches.length === 2) pinch = { d: dist2(e), fov: lookFov ?? camera.fov };
  });
  dom.addEventListener('touchmove', (e) => {
    if (!pinch || e.touches.length !== 2 || !controls.enabled) return;
    lookFov = THREE.MathUtils.clamp(pinch.fov * (pinch.d / dist2(e)), look.minFov, look.maxFov);
  });
  dom.addEventListener('touchend', () => (pinch = null));
  function dist2(e) {
    return Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
  }

  function setPanelOffset(x, y, instant = false) {
    offset.tx = x;
    offset.ty = y;
    if (instant) {
      offset.x = x;
      offset.y = y;
    }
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
      setFov(THREE.MathUtils.lerp(flight.fromFov, flight.toFov, e));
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
      dir.subVectors(hold.tgt, hold.pos).normalize();
      right.crossVectors(dir, camera.up).normalize();
      up.crossVectors(right, dir).normalize();
      camera.position
        .copy(hold.pos)
        .addScaledVector(right, parallaxNow.x * 0.06 * pk)
        .addScaledVector(up, parallaxNow.y * 0.04 * pk);
      camera.lookAt(hold.tgt);
      return;
    }
    if (controls.enabled) {
      controls.update();
      // keep a far look-at point so the next flight turns smoothly
      dir.subVectors(controls.target, camera.position).normalize();
      target.copy(camera.position).addScaledVector(dir, 4);
      if (lookFov != null) setFov(THREE.MathUtils.lerp(camera.fov, lookFov, 1 - Math.exp(-dt * 10)));
    }
  }

  return {
    controls,
    setPose,
    flyTo,
    holdPose,
    enableLook,
    setPanelOffset,
    setParallax,
    update,
    get flying() {
      return !!flight;
    },
    get looking() {
      return controls.enabled;
    },
    currentPose: () => ({ position: camera.position.toArray(), target: target.toArray(), fov: camera.fov }),
  };
}
