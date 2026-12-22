"use client";

import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import { ROUTE_LEGS, ROUTE_STOPS, type V3 } from "./route";
import type { StopId } from "./scene";
import { stops } from "./scene";

export type Pose = { p: V3; l: V3; fov: number };

type JourneyValue = {
	/** live scroll progress 0..1, read per frame — never a React state */
	progressRef: React.MutableRefObject<number>;
	/** scroll progress at which each stop is centred — drives reveal timing */
	stopTsRef: React.MutableRefObject<number[]>;
	/** free-look offsets in radians */
	lookRef: React.MutableRefObject<{ yaw: number; pitch: number }>;
	/** index of the stop the journey is currently parked at, or nearest */
	active: number;
	/** true while the camera is settled at a stop, which is when look is allowed */
	parked: boolean;
	lookEnabled: boolean;
	looking: boolean;
	registerSection: (id: StopId, el: HTMLElement | null) => void;
	scrollToStop: (i: number) => void;
	measure: () => void;
	/** attach to the canvas layer to drive free-look */
	lookHandlers: {
		onPointerDown: (e: React.PointerEvent) => void;
		onPointerMove: (e: React.PointerEvent) => void;
		onPointerUp: (e: React.PointerEvent) => void;
	};
};

const JourneyContext = createContext<JourneyValue | null>(null);

export function useJourney() {
	const ctx = useContext(JourneyContext);
	if (!ctx) throw new Error("useJourney must be used inside <JourneyProvider>");
	return ctx;
}

/** Yaw is unbounded — the visitor can turn the full 360 degrees. */
const PITCH_LIMIT = 1.28; // ~73deg, short of straight up so the view never flips
const TWO_PI = Math.PI * 2;
/** How close to a stop's own scroll position counts as "parked". */
const PARK_WINDOW = 0.035;

export function JourneyProvider({ children }: { children: React.ReactNode }) {
	const progressRef = useRef(0);
	const lookRef = useRef({ yaw: 0, pitch: 0 });
	const stopTsRef = useRef<number[]>(stops.map((_, i) => i / (stops.length - 1)));
	const sectionsRef = useRef(new Map<StopId, HTMLElement>());
	const dragRef = useRef<{ id: number; x: number; y: number } | null>(null);

	const [active, setActive] = useState(0);
	const [parked, setParked] = useState(true);
	const [looking, setLooking] = useState(false);
	const [lookEnabled, setLookEnabled] = useState(false);

	/* Look is available everywhere. On touch the canvas uses touch-action:pan-y,
	   so a horizontal drag turns the camera while a vertical drag still scrolls
	   the page — the two gestures never fight. */
	const coarseRef = useRef(false);
	useEffect(() => {
		const mq = window.matchMedia("(pointer: coarse)");
		const apply = () => {
			coarseRef.current = mq.matches;
			setLookEnabled(true);
		};
		apply();
		mq.addEventListener("change", apply);
		return () => mq.removeEventListener("change", apply);
	}, []);

	const registerSection = useCallback((id: StopId, el: HTMLElement | null) => {
		if (el) sectionsRef.current.set(id, el);
		else sectionsRef.current.delete(id);
	}, []);

	/**
	 * Pin each camera stop to where its section actually sits on the page, so the
	 * two stay in sync no matter how the content reflows.
	 */
	const measure = useCallback(() => {
		const vh = window.innerHeight;
		const max = Math.max(
			1,
			document.documentElement.scrollHeight - vh,
		);

		const ts = stops.map((s, i) => {
			const el = sectionsRef.current.get(s.id);
			if (!el) return i / (stops.length - 1);
			const centre = el.offsetTop + el.offsetHeight / 2 - vh / 2;
			return Math.max(0, Math.min(1, centre / max));
		});

		/* Keep them strictly increasing — a short section could otherwise tie. */
		for (let i = 1; i < ts.length; i++) {
			if (ts[i] <= ts[i - 1]) ts[i] = Math.min(1, ts[i - 1] + 0.004);
		}
		/* The opening stop is the top of the page. The final stop sits wherever
		   its section actually centres: the footer follows it, so pinning it to
		   the very bottom would leave the camera short of the tower while the
		   contact form is on screen. */
		ts[0] = 0;
		stopTsRef.current = ts;

	}, []);

	useEffect(() => {
		measure();
		const onResize = () => measure();
		window.addEventListener("resize", onResize);

		/* Content can reflow after fonts and images land. */
		const ro = new ResizeObserver(() => measure());
		ro.observe(document.body);

		return () => {
			window.removeEventListener("resize", onResize);
			ro.disconnect();
		};
	}, [measure]);

	/* Progress + which stop we are at. The ref updates every frame; the state
	   only changes when the answer actually changes. */
	useEffect(() => {
		let raf = 0;
		const tick = () => {
			raf = requestAnimationFrame(tick);
			const max = Math.max(
				1,
				document.documentElement.scrollHeight - window.innerHeight,
			);
			const t = Math.max(0, Math.min(1, window.scrollY / max));
			progressRef.current = t;

			const ts = stopTsRef.current;
			let nearest = 0;
			let best = Number.POSITIVE_INFINITY;
			for (let i = 0; i < ts.length; i++) {
				const d = Math.abs(ts[i] - t);
				if (d < best) {
					best = d;
					nearest = i;
				}
			}
			setActive((prev) => (prev === nearest ? prev : nearest));
			const isParked = best < PARK_WINDOW;
			setParked((prev) => (prev === isParked ? prev : isParked));
		};
		raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	}, []);

	/* Travelling again eases the view back to the road ahead, taking the short
	   way round so a 350-degree turn unwinds by 10 degrees, not 350. */
	useEffect(() => {
		if (parked) return;
		let raf = 0;
		const recentre = () => {
			raf = requestAnimationFrame(recentre);
			const l = lookRef.current;
			let y = ((l.yaw + Math.PI) % TWO_PI + TWO_PI) % TWO_PI - Math.PI;
			y *= 0.965;
			l.yaw = Math.abs(y) < 0.002 ? 0 : y;
			l.pitch *= 0.965;
			if (Math.abs(l.pitch) < 0.002) l.pitch = 0;
		};
		raf = requestAnimationFrame(recentre);
		return () => cancelAnimationFrame(raf);
	}, [parked]);

	const scrollToStop = useCallback((i: number) => {
		const s = stops[i];
		const el = s ? sectionsRef.current.get(s.id) : null;
		if (!el) return;
		const top = el.offsetTop + el.offsetHeight / 2 - window.innerHeight / 2;
		window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
	}, []);

	const lookHandlers = useMemo(
		() => ({
			onPointerDown: (e: React.PointerEvent) => {
				if (!lookEnabled) return;
				dragRef.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
				setLooking(true);
			},
			onPointerMove: (e: React.PointerEvent) => {
				const d = dragRef.current;
				if (!d || d.id !== e.pointerId) return;
				const dx = (e.clientX - d.x) / window.innerWidth;
				const dy = (e.clientY - d.y) / window.innerHeight;

				/* Yaw wraps freely for a full turn. */
				lookRef.current.yaw -= dx * 3.2;

				/* Pitch is clamped, and left alone on touch so vertical drags stay
				   a page scroll. */
				if (!coarseRef.current) {
					lookRef.current.pitch = Math.max(
						-PITCH_LIMIT,
						Math.min(PITCH_LIMIT, lookRef.current.pitch - dy * 1.6),
					);
				}
				dragRef.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
			},
			onPointerUp: () => {
				dragRef.current = null;
				setLooking(false);
			},
		}),
		[lookEnabled],
	);

	const value = useMemo<JourneyValue>(
		() => ({
			progressRef,
			stopTsRef,
			lookRef,
			active,
			parked,
			lookEnabled,
			looking,
			registerSection,
			scrollToStop,
			measure,
			lookHandlers,
		}),
		[
			active,
			parked,
			lookEnabled,
			looking,
			registerSection,
			scrollToStop,
			measure,
			lookHandlers,
		],
	);

	return (
		<JourneyContext.Provider value={value}>{children}</JourneyContext.Provider>
	);
}

/* ------------------------------------------------------------ interpolation */

function smoother(x: number) {
	return x * x * x * (x * (x * 6 - 15) + 10);
}

function smoothstep(a: number, b: number, x: number) {
	const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
	return t * t * (3 - 2 * t);
}

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const mix3 = (a: V3, b: V3, t: number): V3 => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];

/* Arc-length tables, so the camera travels each leg at an even pace however
   unevenly its path points are spaced. */
const LEGS = ROUTE_LEGS.map(({ pts }) => {
	const cum = [0];
	for (let i = 1; i < pts.length; i++) {
		const [a, b] = [pts[i - 1], pts[i]];
		cum.push(cum[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]));
	}
	return { pts, cum, len: cum[cum.length - 1] };
});

function along(leg: (typeof LEGS)[number], metres: number): V3 {
	const { pts, cum, len } = leg;
	if (metres <= 0) return pts[0];
	if (metres >= len) return pts[pts.length - 1];
	let k = 1;
	while (cum[k] < metres) k++;
	return mix3(pts[k - 1], pts[k], (metres - cum[k - 1]) / (cum[k] - cum[k - 1]));
}

/** How far ahead along the path the camera looks while it is travelling. */
const LOOK_AHEAD = 22;

/**
 * Camera pose at a given scroll progress. Easing is applied once per leg —
 * stop to stop — so the camera settles at every stop but never hesitates at
 * the intermediate path points. While travelling it looks down the path;
 * approaching a stop it turns to that stop's framing.
 */
export function poseAt(stopTs: number[], t: number): Pose {
	const n = ROUTE_STOPS.length;
	if (t <= stopTs[0]) return ROUTE_STOPS[0];
	if (t >= stopTs[n - 1]) return ROUTE_STOPS[n - 1];

	let i = 0;
	while (i < n - 2 && stopTs[i + 1] < t) i++;

	const A = ROUTE_STOPS[i];
	const B = ROUTE_STOPS[i + 1];
	const leg = LEGS[i];
	const span = Math.max(1e-6, stopTs[i + 1] - stopTs[i]);
	const u = smoother(Math.max(0, Math.min(1, (t - stopTs[i]) / span)));

	const p = along(leg, u * leg.len);
	const ahead = along(leg, Math.min(leg.len, u * leg.len + LOOK_AHEAD));
	/* On a vertical move "ahead" is straight down, which would lock the
	   camera's rotation — look at the next stop's framing instead. */
	const flat = Math.hypot(ahead[0] - p[0], ahead[2] - p[2]);
	const travel: V3 = flat < 3 ? B.l : [ahead[0], ahead[1] + 1.2, ahead[2]];

	const leave = smoothstep(0, 0.22, u);
	const arrive = smoothstep(0.72, 1, u);
	const l = mix3(mix3(A.l, travel, leave), B.l, arrive);

	return { p, l, fov: mix(A.fov, B.fov, u) };
}
