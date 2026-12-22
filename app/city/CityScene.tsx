"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { projects } from "@/app/constants";
import { poseAt, useJourney } from "./journey";
import CyberCityModel from "./CyberCityModel";
import { envTexture, glowTexture, skyTexture } from "./materials";
import { BILLBOARD_SLOTS, ROUTE_GROUND, ROUTE_STOPS } from "./route";
import { stopIndex } from "./scene";

/* Shared scratch objects — allocating inside useFrame would churn the heap. */
const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _v = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);
const _fwd = new THREE.Vector3();

/** Fallback pavement height; the model's streets sit 40 cm above its origin. */
const STREET_Y = 0.4;

/** Pavement height near (x, z), from samples measured along the route. */
function groundAt(x: number, z: number) {
	let best = Number.POSITIVE_INFINITY;
	let y = STREET_Y;
	for (const [gx, gy, gz] of ROUTE_GROUND) {
		const d = (gx - x) * (gx - x) + (gz - z) * (gz - z);
		if (d < best) {
			best = d;
			y = gy;
		}
	}
	return y;
}
const _right = new THREE.Vector3(1, 0, 0);
const _qYaw = new THREE.Quaternion();
const _qPitch = new THREE.Quaternion();

/** Smooth, frame-rate independent approach. */
function damp(current: number, target: number, lambda: number, dt: number) {
	return current + (target - current) * (1 - Math.exp(-lambda * dt));
}

/* ------------------------------------------------------------- camera rig */

function CameraRig() {
	const { stopTsRef, progressRef, lookRef } = useJourney();
	const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
	const pos = useRef(new THREE.Vector3(...ROUTE_STOPS[0].p));
	const look = useRef(new THREE.Vector3(...ROUTE_STOPS[0].l));
	const fov = useRef(ROUTE_STOPS[0].fov);

	useFrame((_, delta) => {
		const dt = Math.min(0.05, delta);
		const pose = poseAt(stopTsRef.current, progressRef.current);

		pos.current.x = damp(pos.current.x, pose.p[0], 5.5, dt);
		pos.current.y = damp(pos.current.y, pose.p[1], 5.5, dt);
		pos.current.z = damp(pos.current.z, pose.p[2], 5.5, dt);

		look.current.x = damp(look.current.x, pose.l[0], 4.5, dt);
		look.current.y = damp(look.current.y, pose.l[1], 4.5, dt);
		look.current.z = damp(look.current.z, pose.l[2], 4.5, dt);

		fov.current = damp(fov.current, pose.fov ?? 60, 4, dt);
		if (Math.abs(camera.fov - fov.current) > 0.01) {
			camera.fov = fov.current;
			camera.updateProjectionMatrix();
		}

		camera.position.copy(pos.current);

		/* Base orientation follows the route. The visitor's look is layered on
		   top: yaw around *world* up so a full turn keeps the horizon level, and
		   pitch about the camera's own right axis. */
		_m.lookAt(pos.current, look.current, _up);
		_q.setFromRotationMatrix(_m);
		_qYaw.setFromAxisAngle(_up, lookRef.current.yaw);
		_qPitch.setFromAxisAngle(_right, lookRef.current.pitch);
		camera.quaternion.copy(_qYaw).multiply(_q).multiply(_qPitch);

		/* TEMP-RIG-DEBUG */
		if (process.env.NODE_ENV !== "production") {
			(window as unknown as { __rig?: unknown }).__rig = {
				t: +progressRef.current.toFixed(4),
				stopTs: stopTsRef.current.map((v) => +v.toFixed(4)),
				poseP: pose.p.map((v) => +v.toFixed(2)),
				poseL: pose.l.map((v) => +v.toFixed(2)),
				cam: camera.position.toArray().map((v) => +v.toFixed(2)),
				dir: camera.getWorldDirection(new THREE.Vector3()).toArray().map((v) => +v.toFixed(3)),
				lookOffset: [+lookRef.current.yaw.toFixed(3), +lookRef.current.pitch.toFixed(3)],
				fov: +camera.fov.toFixed(1),
			};
		}
	});

	return null;
}

/* ------------------------------------------------------------------- sky */

function Sky() {
	const stars = useMemo(() => {
		const N = 1400;
		const pos = new Float32Array(N * 3);
		for (let i = 0; i < N; i++) {
			/* Upper hemisphere only — stars below the horizon would sit inside
			   the city. */
			const u = Math.random();
			const theta = Math.random() * Math.PI * 2;
			const phi = Math.acos(1 - u * 0.92);
			const r = 700 + Math.random() * 120;
			pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
			pos[i * 3 + 1] = r * Math.cos(phi);
			pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
		}
		const g = new THREE.BufferGeometry();
		g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
		return g;
	}, []);

	return (
		<group>
			<mesh scale={[1, 1, 1]} renderOrder={-1}>
				<sphereGeometry args={[900, 32, 20]} />
				<meshBasicMaterial
					map={skyTexture()}
					side={THREE.BackSide}
					fog={false}
					depthWrite={false}
					toneMapped={false}
				/>
			</mesh>
			<points geometry={stars}>
				<pointsMaterial
					color="#cfe6ff"
					size={2.1}
					sizeAttenuation={false}
					transparent
					opacity={0.85}
					fog={false}
					depthWrite={false}
				/>
			</points>
		</group>
	);
}

/* ------------------------------------------------------------- landmarks */

/** Fades a group in as the journey reaches its stop. */
function useReveal(stop: string, ref: React.RefObject<THREE.Group>, lead = 0.09) {
	const { progressRef, stopTsRef } = useJourney();
	const idx = stopIndex.get(stop as never) ?? 0;

	useFrame((_, delta) => {
		const g = ref.current;
		if (!g) return;
		const t = stopTsRef.current[idx] ?? 1;
		const raw = (progressRef.current - (t - lead)) / lead;
		const want = Math.max(0, Math.min(1, raw));
		g.userData.k = damp(g.userData.k ?? 0, want, 4, Math.min(0.05, delta));
		g.traverse((o) => {
			const mesh = o as THREE.Mesh;
			const mat = mesh.material as THREE.MeshBasicMaterial | undefined;
			if (mat && "opacity" in mat && mesh.userData.fade) {
				mat.opacity = g.userData.k;
			}
		});
	});
}

function Billboards() {
	const slots = BILLBOARD_SLOTS.slice(0, projects.length);
	const [textures, setTextures] = useState<(THREE.Texture | null)[]>(() =>
		projects.map(() => null),
	);
	const ref = useRef<THREE.Group>(null);
	useReveal("missions", ref, 0.16);

	/* Screenshots come through Next's image optimiser, so the billboards cost
	   optimised thumbnails rather than the full-size PNGs. A failure just leaves
	   that panel dark instead of tearing down the scene. */
	useEffect(() => {
		const loader = new THREE.TextureLoader();
		let alive = true;
		const made: THREE.Texture[] = [];

		projects.forEach((p, i) => {
			const url = `/_next/image?url=${encodeURIComponent(p.image)}&w=640&q=70`;
			loader.load(
				url,
				(tex) => {
					if (!alive) {
						tex.dispose();
						return;
					}
					tex.colorSpace = THREE.SRGBColorSpace;
					made.push(tex);
					setTextures((prev) => {
						const next = [...prev];
						next[i] = tex;
						return next;
					});
				},
				undefined,
				() => {},
			);
		});

		return () => {
			alive = false;
			for (const t of made) t.dispose();
		};
	}, []);

	return (
		<group ref={ref}>
			{slots.map((s, i) => {
				const tex = textures[i];
				return (
					<group
						key={projects[i].name}
						position={[s.x, s.y, s.z]}
						rotation={[0, s.rotY, 0]}
					>
						{/* frame */}
						<mesh position={[0, 0, -0.15]}>
							<planeGeometry args={[s.w + 0.7, s.h + 0.7]} />
							<meshBasicMaterial color="#ff3ec8" />
						</mesh>
						{/* Keyed on the texture so the material is *created* with its map.
						    Attaching a map to an already-compiled material leaves three
						    rendering flat white until the shader is rebuilt. */}
						{tex ? (
							<mesh key={tex.uuid}>
								<planeGeometry args={[s.w, s.h]} />
								<meshBasicMaterial map={tex} toneMapped={false} />
							</mesh>
						) : (
							<mesh>
								<planeGeometry args={[s.w, s.h]} />
								<meshBasicMaterial color="#0a0f1e" />
							</mesh>
						)}
						<sprite position={[0, 0, 1.4]} scale={[s.w * 1.5, s.h * 1.7, 1]}>
							<spriteMaterial
								map={glowTexture()}
								color="#ff3ec8"
								transparent
								opacity={0.22}
								depthWrite={false}
								blending={THREE.AdditiveBlending}
							/>
						</sprite>
					</group>
				);
			})}
		</group>
	);
}

/* ----------------------------------------------------------------- walker */

/**
 * The figure is built from primitives and animated by hand: no rig, no
 * download. The walk cycle is driven by how fast the camera is travelling, so
 * it steps when you scroll and settles when you stop to read.
 */
function Walker() {
	const group = useRef<THREE.Group>(null);
	const legL = useRef<THREE.Mesh>(null);
	const legR = useRef<THREE.Mesh>(null);
	const armL = useRef<THREE.Mesh>(null);
	const armR = useRef<THREE.Mesh>(null);
	const body = useRef<THREE.Group>(null);
	const camera = useThree((s) => s.camera);

	const phase = useRef(0);
	const lastPos = useRef(new THREE.Vector3());
	const speed = useRef(0);

	useFrame((_, delta) => {
		const g = group.current;
		if (!g) return;
		const dt = Math.min(0.05, delta);

		/* Speed from how far the camera moved this frame. */
		const moved = _v.copy(camera.position).sub(lastPos.current).setY(0).length();
		lastPos.current.copy(camera.position);
		speed.current = damp(speed.current, Math.min(1, moved / (dt * 26)), 6, dt);

		/* Walk a few metres ahead along the camera's heading, on the ground. */
		camera.getWorldDirection(_fwd);
		_fwd.y = 0;
		if (_fwd.lengthSq() < 1e-6) _fwd.set(0, 0, -1);
		_fwd.normalize();
		g.position.x = damp(g.position.x, camera.position.x + _fwd.x * 6.4, 6, dt);
		g.position.z = damp(g.position.z, camera.position.z + _fwd.z * 6.4, 6, dt);
		/* Stand on the measured pavement, which is not flat across the city. */
		const ground = groundAt(g.position.x, g.position.z);
		g.position.y = damp(g.position.y, ground, 10, dt);
		g.rotation.y = Math.atan2(_fwd.x, _fwd.z);

		/* TEMP-WALKER-DEBUG */
		if (process.env.NODE_ENV !== "production") {
			const ndc = g.getWorldPosition(new THREE.Vector3()).project(camera);
			(window as unknown as { __walker?: unknown }).__walker = {
				pos: g.position.toArray().map((v) => +v.toFixed(2)),
				world: g.getWorldPosition(new THREE.Vector3()).toArray().map((v) => +v.toFixed(2)),
				cam: camera.position.toArray().map((v) => +v.toFixed(2)),
				ndc: ndc.toArray().map((v) => +v.toFixed(3)),
				visible: camera.position.y - ground < 6,
				ground,
				parent: g.parent?.type,
				scale: g.scale.toArray(),
				meshes: g.children.length,
			};
		}
		/* Only present once the camera is down at street level. */
		const visible = camera.position.y - ground < 6;
		g.visible = visible;
		if (!visible) return;

		phase.current += dt * (2.2 + speed.current * 7.5);
		const s = Math.sin(phase.current) * (0.25 + speed.current * 0.75);
		const c = Math.cos(phase.current) * (0.2 + speed.current * 0.5);

		if (legL.current) legL.current.rotation.x = s;
		if (legR.current) legR.current.rotation.x = -s;
		if (armL.current) armL.current.rotation.x = -s * 0.75;
		if (armR.current) armR.current.rotation.x = s * 0.75;
		if (body.current) {
			body.current.position.y = 0.9 + Math.abs(c) * 0.06;
			body.current.rotation.z = Math.sin(phase.current * 2) * 0.02;
		}
	});

	const shell = (
		<meshStandardMaterial color="#0d1220" roughness={0.45} metalness={0.3} />
	);

	return (
		<group ref={group} position={[1.2, 0, -10]}>
			<group ref={body} position={[0, 0.9, 0]}>
				{/* torso */}
				<mesh position={[0, 0.34, 0]}>
					<capsuleGeometry args={[0.19, 0.42, 4, 10]} />
					{shell}
				</mesh>
				{/* chest light */}
				<mesh position={[0, 0.42, 0.19]}>
					<boxGeometry args={[0.19, 0.34, 0.03]} />
					<meshBasicMaterial color="#8af4ff" />
				</mesh>
				{/* shoulder strips catch the eye at street scale */}
				<mesh position={[0, 0.62, 0]}>
					<boxGeometry args={[0.46, 0.05, 0.22]} />
					<meshBasicMaterial color="#22e4ff" />
				</mesh>
				{/* head + visor */}
				<mesh position={[0, 0.83, 0]}>
					<sphereGeometry args={[0.16, 14, 14]} />
					{shell}
				</mesh>
				<mesh position={[0, 0.85, 0.13]}>
					<boxGeometry args={[0.2, 0.07, 0.04]} />
					<meshBasicMaterial color="#22e4ff" />
				</mesh>
				{/* arms */}
				<mesh ref={armL} position={[-0.26, 0.5, 0]}>
					<capsuleGeometry args={[0.06, 0.42, 4, 8]} />
					{shell}
				</mesh>
				<mesh ref={armR} position={[0.26, 0.5, 0]}>
					<capsuleGeometry args={[0.06, 0.42, 4, 8]} />
					{shell}
				</mesh>
				{/* legs */}
				<mesh ref={legL} position={[-0.11, -0.02, 0]}>
					<capsuleGeometry args={[0.075, 0.5, 4, 8]} />
					{shell}
				</mesh>
				<mesh ref={legR} position={[0.11, -0.02, 0]}>
					<capsuleGeometry args={[0.075, 0.5, 4, 8]} />
					{shell}
				</mesh>
			</group>

			{/* A faint glow at the feet only — brighter and it pools on the road as a blob. */}
			<pointLight color="#22e4ff" intensity={1.2} distance={5} position={[0, 1.2, 0]} />
		</group>
	);
}

/* -------------------------------------------------------------- assembly */

export default function CityScene({ quality }: { quality: "high" | "low" }) {
	const scene = useThree((st) => st.scene);
	const gl = useThree((st) => st.gl);

	/* Image-based light from the blue-hour sky, so glass and wet paving pick up
	   the dusk gradient instead of reading flat. */
	useEffect(() => {
		const pmrem = new THREE.PMREMGenerator(gl);
		const env = pmrem.fromEquirectangular(envTexture()).texture;
		scene.environment = env;
		return () => {
			scene.environment = null;
			env.dispose();
			pmrem.dispose();
		};
	}, [gl, scene]);

	return (
		<>
			<CameraRig />

			<color attach="background" args={["#0b1428"]} />
			<fogExp2 attach="fog" args={["#16223d", 0.0032]} />

			<hemisphereLight args={["#7c9ae0", "#221a14", 1.15]} />
			{/* Last of the daylight, low in the west. */}
			<directionalLight position={[-400, 120, 180]} intensity={0.85} color="#a9bdff" />
			<ambientLight intensity={0.22} color="#44557f" />

			<Sky />
			<Suspense fallback={null}>
				<CyberCityModel />
				{quality === "high" && <Billboards />}
			</Suspense>
			<Walker />
		</>
	);
}
