"use client";

import { useSyncExternalStore } from "react";

/**
 * Load state for the 3D city, shared between the model (inside the WebGL
 * canvas) and the DOM around it. Deliberately free of three.js imports so the
 * page can read it without pulling the 3D bundle forward.
 */

export const CITY_URL = "/models/cybercity/cybercity.glb";

export type CityLoad = { progress: number; ready: boolean; failed: boolean };

const INITIAL: CityLoad = { progress: 0, ready: false, failed: false };
let state: CityLoad = INITIAL;
const listeners = new Set<() => void>();

export const cityLoad = {
	get: (): CityLoad => state,
	set(patch: Partial<CityLoad>) {
		const next = { ...state, ...patch };
		if (
			next.progress === state.progress &&
			next.ready === state.ready &&
			next.failed === state.failed
		)
			return;
		state = next;
		for (const fn of listeners) fn();
	},
	subscribe(fn: () => void) {
		listeners.add(fn);
		return () => {
			listeners.delete(fn);
		};
	},
};

export function useCityLoad(): CityLoad {
	return useSyncExternalStore(cityLoad.subscribe, cityLoad.get, () => INITIAL);
}
