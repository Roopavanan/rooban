"use client";

import { useLoader } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { CITY_URL, cityLoad } from "./loadState";

/** The model is authored in centimetres; the scene works in metres. */
export const CITY_SCALE = 0.01;

/**
 * "CyberCity_2099_V2" by Animateria, CC-BY-4.0 — credited in the site footer.
 * Compressed with gltf-transform (meshopt geometry, WebP textures): 30.5 MB → 4.1 MB.
 *
 * Materials are re-graded for blue hour here rather than in the file, so the
 * look can be tuned without re-exporting the model.
 */
export default function CyberCityModel() {
	const gltf = useLoader(
		GLTFLoader,
		CITY_URL,
		(loader) => {
			(loader as GLTFLoader).setMeshoptDecoder(MeshoptDecoder);
		},
		(e) => {
			if (e.total) cityLoad.set({ progress: Math.round((e.loaded / e.total) * 100) });
		},
	);

	const root = useMemo(() => {
		const scene = gltf.scene;
		scene.scale.setScalar(CITY_SCALE);

		scene.traverse((o) => {
			const mesh = o as THREE.Mesh;
			if (!mesh.isMesh) return;
			mesh.frustumCulled = true;
			const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
			for (const m of mats) gradeForBlueHour(m as THREE.MeshStandardMaterial);
		});
		return scene;
	}, [gltf]);

	useEffect(() => {
		cityLoad.set({ ready: true, progress: 100 });
	}, [root]);

	useEffect(
		() => () => {
			root.traverse((o) => {
				const mesh = o as THREE.Mesh;
				if (!mesh.isMesh) return;
				mesh.geometry.dispose();
				const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
				for (const m of mats) {
					const std = m as THREE.MeshStandardMaterial;
					std.map?.dispose();
					std.emissiveMap?.dispose();
					m.dispose();
				}
			});
		},
		[root],
	);

	return <primitive object={root} />;
}

/**
 * Blue-hour grade. Lit things (windows, signage, lamps) keep their glow; the
 * built fabric is pulled down and cooled so it reads as dusk, not as a
 * brightly-lit toy.
 */
function gradeForBlueHour(m: THREE.MeshStandardMaterial) {
	/* The loader caches the model, so a remount (e.g. navigating back to the
	   home page) sees already-graded materials. Grade exactly once. */
	if (!m || !("color" in m) || m.userData.graded) return;
	m.userData.graded = true;
	const name = m.name || "";
	const lit =
		/Windows_ilum|Publicity|Holograms|neon|Blue_emit|red_light|lamppost/i.test(name) ||
		(m.emissive && m.emissive.getHex() !== 0x000000);

	if (lit) {
		m.emissiveIntensity = Math.max(m.emissiveIntensity ?? 1, 1.6);
		m.toneMapped = false;
		return;
	}

	/* Fabric: darker and a touch cooler, with a little sheen so it catches the sky. */
	m.color.multiplyScalar(/Terrain|Trees/i.test(name) ? 0.6 : 0.78);
	m.color.lerp(new THREE.Color("#5d7bb0"), 0.12);
	m.roughness = Math.min(1, (m.roughness ?? 1) * 0.85);
	m.envMapIntensity = 1.25;
}
