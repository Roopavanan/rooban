import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export function createScene({ container, isMobile, fov }) {
  const renderer = new THREE.WebGLRenderer({
    antialias: !isMobile,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.5));
  renderer.setSize(container.clientWidth, container.clientHeight, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);
  // Static scene → render shadow maps once ("baked"), refresh only when asked.
  renderer.shadowMap.enabled = !isMobile;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(fov, container.clientWidth / container.clientHeight, 0.1, 120);

  // one environment map for reflections, kept dim for a night mood
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  scene.environment = env;
  scene.environmentIntensity = 0.28;

  /* ---- lights ---- */
  scene.add(new THREE.HemisphereLight('#3d4f8f', '#120f16', 0.9));

  // warm desk lamp (shadows on the desk)
  const lamp = new THREE.SpotLight('#ffb466', 9, 0, 0.95, 0.75, 2);
  lamp.position.set(-0.85, 1.29, -4.36);
  lamp.target.position.set(-1.35, 0.76, -4.15);
  scene.add(lamp, lamp.target);

  // soft warm "ceiling" key (shadows on the floor)
  const key = new THREE.SpotLight('#ffd2a1', 40, 0, 0.95, 0.9, 2);
  key.position.set(0.5, 5.6, 0.5);
  key.target.position.set(-0.6, 0, -1.4);
  scene.add(key, key.target);

  if (!isMobile) {
    lamp.castShadow = true;
    lamp.shadow.mapSize.set(1024, 1024);
    lamp.shadow.camera.near = 0.1;
    lamp.shadow.camera.far = 4;
    lamp.shadow.bias = -0.0004;
    lamp.shadow.normalBias = 0.02;
    lamp.shadow.radius = 5;

    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 9;
    key.shadow.bias = -0.0005;
    key.shadow.normalBias = 0.03;
    key.shadow.radius = 6;

    // cool moonlight through the window + neon spill (desktop only)
    const moon = new THREE.DirectionalLight('#8fb0ff', 0.55);
    moon.position.set(-3, 6, -10);
    scene.add(moon);
    const neon = new THREE.PointLight('#9b6bff', 4, 6, 2);
    neon.position.set(-3.7, 1.9, 1.6);
    scene.add(neon);
    const ring = new THREE.PointLight('#fff0dc', 1.6, 3, 2);
    ring.position.set(2.1, 1.42, -1.05);
    scene.add(ring);
  }

  function resize() {
    const w = container.clientWidth;
    const h = container.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  return { renderer, scene, camera, resize, updateShadows: () => (renderer.shadowMap.needsUpdate = true) };
}
