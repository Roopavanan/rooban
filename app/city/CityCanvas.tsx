"use client";

import { Canvas } from "@react-three/fiber";
import { useEffect, useMemo, useState } from "react";
import CityScene from "./CityScene";

function webglAvailable() {
	try {
		const c = document.createElement("canvas");
		return !!(
			window.WebGLRenderingContext &&
			(c.getContext("webgl2") || c.getContext("webgl"))
		);
	} catch {
		return false;
	}
}

/**
 * The 3D layer. It is purely decorative: every word of the portfolio lives in
 * the DOM above it, so if this never mounts the site still reads.
 */
export default function CityCanvas() {
	const [ok, setOk] = useState(false);
	const [quality, setQuality] = useState<"high" | "low">("high");

	useEffect(() => {
		if (!webglAvailable()) return;
		const coarse = window.matchMedia("(pointer: coarse)").matches;
		const cores = navigator.hardwareConcurrency ?? 4;
		setQuality(coarse || cores <= 4 ? "low" : "high");
		setOk(true);
	}, []);

	const dpr = useMemo<[number, number]>(
		() => (quality === "high" ? [1, 1.75] : [1, 1.25]),
		[quality],
	);

	if (!ok) return null;

	return (
		<Canvas
			dpr={dpr}
			frameloop="always"
			gl={{
				antialias: quality === "high",
				powerPreference: "high-performance",
				alpha: false,
			}}
			camera={{ fov: 55, near: 0.5, far: 1200, position: [0, 88, 150] }}
			onCreated={({ gl }) => {
				gl.setClearColor("#04050d", 1);
			}}
		>
			<CityScene quality={quality} />
		</Canvas>
	);
}
