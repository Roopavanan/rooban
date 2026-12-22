/**
 * RVN Studio: 3D app orchestration.
 * Modes: intro (street) → walk in → overview ⇄ section (flights in between).
 */
import * as THREE from 'three';
import { sections, overview, projects, models, hero, doors } from './content.js';
import { createScene } from './three/scene.js';
import { buildRoom } from './three/room.js';
import { buildStreet, loadLogo } from './three/street.js';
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
  const loader = createLoader(['fonts', 'environment', 'street', 'room', 'shaders']);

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
  const logo = await loadLogo();
  loader.finish('fonts');

  const stage = document.getElementById('stage');
  const fov = P(overview.street.intro).fov;
  const { renderer, scene, camera, resize, updateShadows } = createScene({ container: stage, isMobile, fov });
  loader.finish('environment');

  const street = buildStreet({ isMobile, logo, environment: scene.environment });
  loader.finish('street');
  let active = street.scene; // which scene is rendered: street (intro) or the studio room

  const room = buildRoom({ isMobile, logo });
  scene.add(room.root);
  const slotsReady = loadModels(models, { manager: loader.manager, parent: room.root, castShadows: !isMobile });
  loader.finish('room');

  await slotsReady;
  room.monitor.show(projects[0]);
  updateShadows();
  const rig = createRig({
    camera,
    dom: renderer.domElement,
    look: overview.look,
    isMobile,
    reduced,
    fader: document.getElementById('fader'),
    flightSeconds: overview.flightSeconds,
  });
  rig.setPose(P(overview.street.intro));
  // desktop intro: push the building to the right of the hero card
  const introShift = () => (isMobile ? [0, 0] : [-Math.min(stage.clientWidth * 0.24, 440), 0]);
  rig.setPanelOffset(...introShift(), true);
  try {
    await renderer.compileAsync(street.scene, camera);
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
    items: [
      ...sections.map((s) => ({ id: s.id, anchor: s.anchor })),
      { id: 'exit', anchor: doors.exit.anchor },
    ],
    onSelect: (id) => (id === 'enter' ? enterFromHero() : id === 'exit' ? exitToStreet() : goTo(id)),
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

  const fader = document.getElementById('fader');
  /** street → through the door → inside the studio */
  function walkIn(then) {
    mode = 'flying';
    let faded = false;
    const fadeOut = () => {
      if (faded) return;
      faded = true;
      fader.classList.add('is-on');
    };
    hotspots.show(null);
    rig.flyTo(P(overview.street.door), {
      duration: 1.7,
      arc: 0.15,
      inRoom: false,
      onProgress: (t) => t > 0.82 && fadeOut(),
      onDone: () => {
        fadeOut();
        setTimeout(() => {
          active = scene;
          updateShadows();
          rig.setPose(P(overview.entry));
          fader.classList.remove('is-on');
          then();
        }, reduced ? 0 : 260);
      },
    });
  }

  function enter(firstId) {
    if (mode !== 'intro') return;
    root.classList.add('is-entered');
    rig.setPanelOffset(0, 0);
    track('studio_enter');
    walkIn(() => {
      dock.show(true);
      if (firstId) {
        mode = 'overview';
        return goTo(firstId);
      }
      flyToOverview();
    });
  }

  function flyToOverview() {
    mode = 'flying';
    rig.flyTo(P(overview.camera), {
      duration: 2.0,
      onDone: () => {
        mode = 'overview';
        rig.enableLook(true);
        hotspots.show('room');
        hint.classList.add('is-on');
        setTimeout(() => hint.classList.remove('is-on'), 5000);
        announce('Studio overview. Choose a numbered object or use the section navigation.');
      },
    });
  }

  function goTo(id) {
    const i = sections.findIndex((s) => s.id === id);
    if (i < 0) return;
    if (mode === 'intro') return enter(id);
    if (mode === 'section' && i === index) return;
    if (mode === 'flying' && i === index) return;
    index = i;
    const s = sections[i];
    mode = 'flying';
    hotspots.show(null);
    rig.enableLook(false);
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
    if (mode === 'flying') return;
    const from = sections[index];
    const home = P(overview.camera);
    const pose = reset || !from ? home : { position: home.position, target: [from.anchor[0], home.target[1], from.anchor[2]], fov: home.fov };
    index = -1;
    mode = 'flying';
    panel.close();
    rig.setPanelOffset(0, 0);
    dock.setCurrent(null);
    hotspots.show(null);
    history.replaceState(null, '', location.pathname + location.search);
    rig.flyTo(pose, {
      onDone: () => {
        mode = 'overview';
        rig.enableLook(true);
        hotspots.show('room');
        announce('Studio overview.');
      },
    });
    renderer.domElement.focus?.();
  }

  /** studio → out through the side door → back on the street */
  function exitToStreet() {
    if (mode !== 'overview' && mode !== 'section') return;
    mode = 'flying';
    index = -1;
    panel.close();
    hotspots.show(null);
    hint.classList.remove('is-on');
    setHover(null);
    dock.setCurrent(null);
    rig.setPanelOffset(0, 0);
    history.replaceState(null, '', location.pathname + location.search);
    track('studio_exit');
    let faded = false;
    const fadeOut = () => {
      if (faded) return;
      faded = true;
      fader.classList.add('is-on');
    };
    rig.flyTo(P(overview.exit), {
      duration: 1.3,
      onProgress: (t) => t > 0.78 && fadeOut(),
      onDone: () => {
        fadeOut();
        setTimeout(() => {
          active = street.scene;
          updateShadows();
          dock.show(false);
          root.classList.remove('is-entered');
          rig.setPose(P(overview.street.door));
          rig.setPanelOffset(...introShift());
          fader.classList.remove('is-on');
          rig.flyTo(P(overview.street.intro), {
            duration: 1.8,
            arc: 0.15,
            inRoom: false,
            onDone: () => {
              introA = 0;
              mode = 'intro';
              hotspots.show('street');
              announce('Back on the street. Press Enter the studio to go back in.');
              enterBtn.focus?.();
            },
          });
        }, reduced ? 0 : 260);
      },
    });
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
  hotspots.show('street');
  if (autoEnter || (DEBUG && qs.has('auto'))) setTimeout(enterFromHero, reduced ? 0 : 350);

  /* ---------- picking (raycast) ---------- */
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2(9, 9);
  // id → objects that select it (contact = neon sign + sofa; exit = side door)
  const targets = Object.fromEntries(Object.entries(room.sections).map(([id, o]) => [id, [o]]));
  const sofa = room.root.getObjectByName('slot:sofa');
  if (sofa) targets.contact.push(sofa);
  targets.exit = [room.exitDoor];
  const tagOf = new Map();
  for (const [id, objs] of Object.entries(targets)) objs.forEach((o) => tagOf.set(o, id));
  tagOf.set(street.entrance, 'enter');
  const roomPickables = Object.values(targets).flat();
  const streetPickables = [street.entrance];
  let downAt = null;
  let pointerDirty = false;
  const pick = () => {
    const list = mode === 'intro' ? streetPickables : mode === 'overview' ? roomPickables : null;
    if (!list) return null;
    raycaster.setFromCamera(pointer, camera);
    for (let o = raycaster.intersectObjects(list, true)[0]?.object; o; o = o.parent) {
      if (tagOf.has(o)) return tagOf.get(o);
    }
    return null;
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
    if (!downAt || (mode !== 'intro' && mode !== 'overview')) return;
    const moved = Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]);
    downAt = null;
    if (moved > 6) return;
    toNdc(e);
    const id = pick();
    if (id === 'enter') enterFromHero();
    else if (id === 'exit') exitToStreet();
    else if (id) goTo(id);
  });

  /* ---------- hover glow + breathing ---------- */
  const glow = {};
  for (const [id, objs] of Object.entries(targets)) {
    const mats = new Set();
    objs.forEach((obj) => obj.traverse((o) => o.isMesh && o.material?.isMeshStandardMaterial && mats.add(o.material)));
    glow[id] = {
      objs: objs.map((obj) => ({ obj, baseScale: obj.scale.clone() })),
      mats: [...mats].map((m) => ({ m, base: m.emissive.clone(), baseI: m.emissiveIntensity })),
      amt: 0,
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
        m.emissive.copy(base).lerp(glowColor, g.amt * 0.22 * pulse);
        m.emissiveIntensity = Math.max(baseI, g.amt * 0.35);
      }
      const s = 1 + (reduced ? 0 : g.amt * 0.012 * (1 + Math.sin(t * 3)));
      for (const { obj, baseScale } of g.objs) obj.scale.copy(baseScale).multiplyScalar(s);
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
        console.log(`{ position: [${r(p.position)}], target: [${r(p.target)}], fov: ${p.fov.toFixed(0)} }`);
      }
      if (e.key === 'o' || e.key === 'O') {
        rig.enableLook(true);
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
      // slow drift across the street while the hero card is up
      introA += dt * 0.08;
      const ip = P(overview.street.intro);
      const tg = new THREE.Vector3().fromArray(ip.target);
      const off = new THREE.Vector3().fromArray(ip.position).sub(tg);
      off.applyAxisAngle(THREE.Object3D.DEFAULT_UP, Math.sin(introA) * 0.07);
      camera.position.copy(tg).add(off);
      camera.lookAt(tg);
    }
    rig.update(dt, size.w, size.h);
    if (active === scene) room.tick(t, dt);

    if (pointerDirty && (mode === 'overview' || mode === 'intro') && !rig.flying) setHover(pick());
    updateGlow(t, dt);

    camera.updateMatrixWorld();
    hotspots.update(camera, size.w, size.h);
    renderer.render(active, camera);
  });
  // (requestAnimationFrame already pauses automatically in hidden tabs)
}
