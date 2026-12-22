/**
 * RVN Studio: 3D app orchestration.
 * Modes: intro → overview ⇄ section (flights in between).
 */
import * as THREE from 'three';
import { sections, overview, projects, models, hero } from './content.js';
import { createScene } from './three/scene.js';
import { buildRoom } from './three/room.js';
import { loadModels } from './three/models.js';
import { createRig } from './three/rig.js';
import { createLoader } from './ui/loader.js';
import { createHotspots } from './ui/hotspots.js';
import { createPanel } from './ui/panel.js';
import { createDock } from './ui/dock.js';
import { track } from './analytics.js';

const root = document.documentElement;
const qs = new URLSearchParams(location.search);
const DEBUG = qs.has('debug');

export async function start({ autoEnter = false } = {}) {
  const mqMobile = matchMedia('(max-width: 820px), (pointer: coarse) and (max-width: 1100px)');
  const isMobile = mqMobile.matches;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const P = (pose) => (isMobile ? pose.mobile : pose.desktop);
  if (isMobile) root.classList.add('is-mobile');

  const enterBtn = document.getElementById('enter');
  enterBtn.dataset.label = hero.enterLabel;
  enterBtn.disabled = true;
  enterBtn.classList.remove('is-ready');

  /* ---------- loading (real progress) ---------- */
  const loader = createLoader(['fonts', 'environment', 'room', 'shaders']);

  // Caveat is only used on the whiteboard texture, so load it here (not in the HTML head)
  const handFont = document.createElement('link');
  handFont.rel = 'stylesheet';
  handFont.href = 'https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&display=swap';
  document.head.appendChild(handFont);
  await Promise.race([
    Promise.all([
      document.fonts.load('400 64px "Instrument Serif"'),
      document.fonts.load('800 64px Manrope'),
      new Promise((r) => (handFont.onload = r)).then(() => document.fonts.load('700 64px Caveat')),
    ]),
    new Promise((r) => setTimeout(r, 2500)),
  ]).catch(() => {});
  loader.finish('fonts');

  const stage = document.getElementById('stage');
  const fov = isMobile ? overview.fov.mobile : overview.fov.desktop;
  const { renderer, scene, camera, resize, updateShadows } = createScene({ container: stage, isMobile, fov });
  loader.finish('environment');

  const room = buildRoom({ isMobile });
  scene.add(room.root);
  const slotsReady = loadModels(models, { manager: loader.manager, parent: room.root, castShadows: !isMobile });
  loader.finish('room');

  await slotsReady;
  room.monitor.show(projects[0]);
  updateShadows();
  const rig = createRig({
    camera,
    dom: renderer.domElement,
    limits: overview.limits,
    isMobile,
    reduced,
    fader: document.getElementById('fader'),
    flightSeconds: overview.flightSeconds,
  });
  rig.setPose(P(overview.intro));
  // desktop intro: push the room to the right of the hero card
  const introShift = () => (isMobile ? [0, 0] : [-Math.min(stage.clientWidth * 0.2, 340), 0]);
  rig.setPanelOffset(...introShift());
  try {
    await renderer.compileAsync(scene, camera);
  } catch {}
  loader.finish('shaders');
  await loader.done;
  root.classList.add('is-ready');
  loader.ready();

  /* ---------- UI ---------- */
  const live = document.getElementById('live');
  const announce = (t) => {
    live.textContent = '';
    requestAnimationFrame(() => (live.textContent = t));
  };
  const hint = document.getElementById('hint');

  const panel = createPanel({
    onProjectChange(i) {
      room.monitor.show(projects[i]);
      room.monitor.preload(projects[(i + 1) % projects.length]);
    },
  });

  let mode = 'intro';
  let index = -1; // current section index
  let hovered = null;

  const hotspots = createHotspots({
    sections,
    onSelect: (id) => goTo(id),
    onHover: (id) => setHover(id),
  });
  const dock = createDock({
    sections,
    onGo: (id) => goTo(id),
    onPrev: () => step(-1),
    onNext: () => step(1),
    onBack: () => back(),
    onReset: () => back(true),
  });

  function setHover(id) {
    if (hovered === id) return;
    hovered = id;
    hotspots.setHover(id);
    renderer.domElement.style.cursor = id ? 'pointer' : '';
  }

  const sheetLayout = matchMedia('(max-width: 820px)');
  function panelOffset() {
    if (sheetLayout.matches) {
      const { h } = panel.size();
      return [0, h / 2];
    }
    const { w } = panel.size();
    return [(w + 24) / 2, 0];
  }

  function enter(firstId) {
    if (mode !== 'intro') return;
    root.classList.add('is-entered');
    dock.show(true);
    rig.setPanelOffset(0, 0);
    track('studio_enter');
    if (firstId) return goTo(firstId);
    mode = 'flying';
    rig.flyTo(P(overview.camera), {
      duration: 1.8,
      onDone: () => {
        mode = 'overview';
        rig.enableOrbit(true);
        hotspots.show(true);
        hint.classList.add('is-on');
        setTimeout(() => hint.classList.remove('is-on'), 5000);
        announce('Studio overview. Choose a numbered object or use the section navigation.');
      },
    });
  }

  function goTo(id) {
    const i = sections.findIndex((s) => s.id === id);
    if (i < 0) return;
    if (mode === 'intro') root.classList.add('is-entered'), dock.show(true);
    if (mode === 'section' && i === index) return;
    if (mode === 'flying' && i === index) return;
    index = i;
    const s = sections[i];
    mode = 'flying';
    hotspots.show(false);
    hint.classList.remove('is-on');
    setHover(null);
    panel.close();
    rig.setPanelOffset(0, 0);
    dock.setCurrent(s.id);
    history.replaceState(null, '', `#${s.id}`);
    let opened = false;
    const openPanel = () => {
      if (opened) return;
      opened = true;
      panel.open(s.id);
      // wait one frame so the panel has its size
      requestAnimationFrame(() => rig.setPanelOffset(...panelOffset()));
    };
    rig.flyTo(P(s.camera), {
      onProgress: (t) => t > 0.72 && openPanel(),
      onDone: () => {
        openPanel();
        mode = 'section';
        rig.holdPose(P(s.camera));
      },
    });
    if (s.id === 'websites') room.monitor.preload(projects[(panel.project + 1) % projects.length]);
    announce(`Section ${s.num} of ${sections.length}: ${s.label}`);
    track('section_view', { section: s.id });
  }

  function back(reset = false) {
    if (mode === 'intro') return;
    if (mode === 'overview' && !reset) return;
    index = -1;
    mode = 'flying';
    panel.close();
    rig.setPanelOffset(0, 0);
    dock.setCurrent(null);
    history.replaceState(null, '', location.pathname + location.search);
    rig.flyTo(P(overview.camera), {
      onDone: () => {
        mode = 'overview';
        rig.enableOrbit(true);
        hotspots.show(true);
        announce('Studio overview.');
      },
    });
    renderer.domElement.focus?.();
  }

  function step(dir) {
    if (mode === 'intro') return;
    const next = index < 0 ? (dir > 0 ? 0 : sections.length - 1) : (index + dir + sections.length) % sections.length;
    goTo(sections[next].id);
  }

  const enterFromHero = () => {
    const hashId = location.hash.slice(1);
    enter(sections.some((s) => s.id === hashId) ? hashId : null);
  };
  enterBtn.addEventListener('click', enterFromHero);
  if (autoEnter) setTimeout(enterFromHero, reduced ? 0 : 350);

  /* ---------- picking (raycast) ---------- */
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2(9, 9);
  const pickables = Object.values(room.sections);
  let downAt = null;
  let pointerDirty = false;
  const pick = () => {
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects(pickables, true)[0];
    return hit?.object.userData.section || null;
  };
  const toNdc = (e) => {
    const r = renderer.domElement.getBoundingClientRect();
    pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  };
  renderer.domElement.addEventListener('pointermove', (e) => {
    toNdc(e);
    pointerDirty = e.pointerType === 'mouse';
    rig.setParallax(pointer.x, pointer.y);
  });
  renderer.domElement.addEventListener('pointerleave', () => {
    pointer.set(9, 9);
    setHover(null);
  });
  renderer.domElement.addEventListener('pointerdown', (e) => (downAt = [e.clientX, e.clientY]));
  renderer.domElement.addEventListener('pointerup', (e) => {
    if (!downAt || mode === 'intro' || mode === 'flying') return;
    const moved = Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]);
    downAt = null;
    if (moved > 6) return;
    toNdc(e);
    const id = pick();
    if (id) goTo(id);
  });

  /* ---------- hover glow + breathing ---------- */
  const glow = {};
  for (const [id, obj] of Object.entries(room.sections)) {
    const mats = new Set();
    obj.traverse((o) => o.isMesh && o.material?.isMeshStandardMaterial && mats.add(o.material));
    glow[id] = {
      obj,
      mats: [...mats].map((m) => ({ m, base: m.emissive.clone(), baseI: m.emissiveIntensity })),
      amt: 0,
      baseScale: obj.scale.clone(),
    };
  }
  const glowColor = new THREE.Color('#b9a6ff');
  function updateGlow(t, dt) {
    for (const [id, g] of Object.entries(glow)) {
      const want = hovered === id && mode === 'overview' ? 1 : 0;
      g.amt += (want - g.amt) * (1 - Math.exp(-dt * 8));
      if (g.amt < 0.001 && want === 0 && g.idle) continue;
      g.idle = g.amt < 0.001;
      const pulse = 0.75 + Math.sin(t * 3) * 0.25;
      for (const { m, base, baseI } of g.mats) {
        m.emissive.copy(base).lerp(glowColor, g.amt * 0.35 * pulse);
        m.emissiveIntensity = Math.max(baseI, g.amt * 0.6);
      }
      const s = 1 + (reduced ? 0 : g.amt * 0.012 * (1 + Math.sin(t * 3)));
      g.obj.scale.copy(g.baseScale).multiplyScalar(s);
    }
  }

  /* ---------- resize ---------- */
  let size = { w: stage.clientWidth, h: stage.clientHeight };
  const onResize = () => {
    resize();
    size = { w: stage.clientWidth, h: stage.clientHeight };
    if (mode === 'section') rig.setPanelOffset(...panelOffset());
    if (mode === 'intro') rig.setPanelOffset(...introShift());
  };
  window.addEventListener('resize', onResize);
  mqMobile.addEventListener?.('change', () => location.reload());

  /* ---------- debug: ?debug → free orbit, press C to log the camera pose ---------- */
  if (DEBUG) {
    window.rvn = { camera, rig, scene, renderer };
    window.addEventListener('keydown', (e) => {
      if (e.key === 'c' || e.key === 'C') {
        const p = rig.currentPose();
        const r = (a) => a.map((n) => +n.toFixed(2));
        console.log(`{ position: [${r(p.position)}], target: [${r(p.target)}] }`);
      }
      if (e.key === 'o' || e.key === 'O') {
        rig.controls.minAzimuthAngle = -Infinity;
        rig.controls.maxAzimuthAngle = Infinity;
        rig.controls.minDistance = 0.5;
        rig.enableOrbit(true);
        mode = 'overview';
      }
    });
  }

  /* ---------- loop ---------- */
  const clock = new THREE.Clock();
  let introA = 0;
  renderer.setAnimationLoop(() => {
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;

    if (mode === 'intro' && !reduced) {
      // slow drift around the room while the hero card is up
      introA += dt * 0.06;
      const ip = P(overview.intro);
      const tg = new THREE.Vector3().fromArray(ip.target);
      const off = new THREE.Vector3().fromArray(ip.position).sub(tg);
      off.applyAxisAngle(THREE.Object3D.DEFAULT_UP, Math.sin(introA) * 0.18);
      camera.position.copy(tg).add(off);
      camera.lookAt(tg);
    }
    rig.update(dt, size.w, size.h);
    room.tick(t, dt);

    if (pointerDirty && mode === 'overview' && !rig.flying) setHover(pick());
    updateGlow(t, dt);

    camera.updateMatrixWorld();
    hotspots.update(camera, size.w, size.h);
    renderer.render(scene, camera);
  });
  // (requestAnimationFrame already pauses automatically in hidden tabs)
}
