import * as THREE from "three";

/**
 * Runtime-generated textures for the sky, image-based light and glow sprites.
 * All drawn on a 2D canvas, so none of them costs a download.
 */

let sky: THREE.CanvasTexture | null = null;

/**
 * Vertical gradient for the sky dome. Once the camera can turn a full 360 the
 * view goes up as well as around, so "up" has to be a sky rather than a void.
 */
export function skyTexture() {
	if (sky) return sky;
	const c = document.createElement("canvas");
	c.width = 4;
	c.height = 256;
	const g = c.getContext("2d");
	if (g) {
		/* Blue hour: deep indigo overhead, a band of cobalt, and the last warm
		   glow sitting right on the horizon. */
		const grad = g.createLinearGradient(0, 0, 0, 256);
		grad.addColorStop(0, "#070b1c"); // zenith
		grad.addColorStop(0.45, "#101d3f");
		grad.addColorStop(0.72, "#1d3470");
		grad.addColorStop(0.88, "#3c5596");
		grad.addColorStop(0.95, "#8a7e9c"); // dusk haze
		grad.addColorStop(1, "#d7926a"); // last of the sun
		g.fillStyle = grad;
		g.fillRect(0, 0, 4, 256);
	}
	sky = new THREE.CanvasTexture(c);
	sky.needsUpdate = true;
	return sky;
}

let env: THREE.CanvasTexture | null = null;

/**
 * Equirectangular blue-hour environment for image-based lighting. Only its
 * broad gradient matters — it is blurred through PMREM before use.
 */
export function envTexture() {
	if (env) return env;
	const c = document.createElement("canvas");
	c.width = 64;
	c.height = 32;
	const g = c.getContext("2d");
	if (g) {
		const grad = g.createLinearGradient(0, 0, 0, 32);
		grad.addColorStop(0, "#1a2b5c");
		grad.addColorStop(0.46, "#4f6aa8");
		grad.addColorStop(0.5, "#c08a70"); // horizon
		grad.addColorStop(0.56, "#2a2630");
		grad.addColorStop(1, "#0c0d12"); // ground
		g.fillStyle = grad;
		g.fillRect(0, 0, 64, 32);
	}
	env = new THREE.CanvasTexture(c);
	env.mapping = THREE.EquirectangularReflectionMapping;
	env.colorSpace = THREE.SRGBColorSpace;
	env.needsUpdate = true;
	return env;
}

let glow: THREE.CanvasTexture | null = null;

/** Soft radial sprite, used to fake bloom around every light source. */
export function glowTexture() {
	if (glow) return glow;
	const c = document.createElement("canvas");
	c.width = 128;
	c.height = 128;
	const g = c.getContext("2d");
	if (g) {
		const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
		grad.addColorStop(0, "rgba(255,255,255,1)");
		grad.addColorStop(0.25, "rgba(255,255,255,0.42)");
		grad.addColorStop(0.55, "rgba(255,255,255,0.12)");
		grad.addColorStop(1, "rgba(255,255,255,0)");
		g.fillStyle = grad;
		g.fillRect(0, 0, 128, 128);
	}
	glow = new THREE.CanvasTexture(c);
	glow.needsUpdate = true;
	return glow;
}

export function disposeCityAssets() {
	glow?.dispose();
	glow = null;
	sky?.dispose();
	sky = null;
	env?.dispose();
	env = null;
}
