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
import { stops } from "@/app/city/scene";
import { achievementById, levelFromXp } from "./progression";
import { play, setMuted as setEngineMuted } from "./sound";

const SAVE_KEY = "walk.save.v1";
const SAVE_VERSION = 1;

type SaveState = {
	v: number;
	xp: number;
	reached: string[];
	achievements: string[];
	muted: boolean;
};

export type Toast = {
	key: number;
	kind: "xp" | "achievement" | "level" | "info";
	title: string;
	sub?: string;
	glyph?: string;
};

type GameContextValue = {
	ready: boolean;
	xp: number;
	level: ReturnType<typeof levelFromXp>;
	reached: Set<string>;
	unlocked: Set<string>;
	muted: boolean;
	toggleMute: () => void;
	terminalOpen: boolean;
	setTerminalOpen: (v: boolean) => void;
	trophyOpen: boolean;
	setTrophyOpen: (v: boolean) => void;
	arcadeOpen: boolean;
	setArcadeOpen: (v: boolean) => void;
	toasts: Toast[];
	pushToast: (t: Omit<Toast, "key">) => void;
	reachStop: (id: string) => void;
	unlock: (id: string) => void;
	resetProgress: () => void;
	sfx: typeof play;
};

const GameContext = createContext<GameContextValue | null>(null);

export function useGame() {
	const ctx = useContext(GameContext);
	if (!ctx) throw new Error("useGame must be used inside <GameProvider>");
	return ctx;
}

function loadSave(): SaveState | null {
	try {
		const raw = window.localStorage.getItem(SAVE_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw) as SaveState;
		return parsed?.v === SAVE_VERSION ? parsed : null;
	} catch {
		return null;
	}
}

export function GameProvider({ children }: { children: React.ReactNode }) {
	const [ready, setReady] = useState(false);
	const [xp, setXp] = useState(0);
	const [reached, setReached] = useState<Set<string>>(() => new Set());
	const [unlocked, setUnlocked] = useState<Set<string>>(() => new Set());
	const [muted, setMutedState] = useState(true);
	const [terminalOpen, setTerminalOpen] = useState(false);
	const [trophyOpen, setTrophyOpen] = useState(false);
	const [arcadeOpen, setArcadeOpen] = useState(false);
	const [toasts, setToasts] = useState<Toast[]>([]);

	const toastKey = useRef(0);
	const levelRef = useRef(1);
	/* Authoritative sets. React can invoke a state updater twice, so awards must
	   never happen inside one. */
	const reachedRef = useRef<Set<string>>(new Set());
	const unlockedRef = useRef<Set<string>>(new Set());

	const level = useMemo(() => levelFromXp(xp), [xp]);

	const pushToast = useCallback((t: Omit<Toast, "key">) => {
		toastKey.current += 1;
		const key = toastKey.current;
		setToasts((prev) => [...prev.slice(-3), { ...t, key }]);
		window.setTimeout(
			() => setToasts((prev) => prev.filter((x) => x.key !== key)),
			4200,
		);
	}, []);

	useEffect(() => {
		const save = loadSave();
		if (save) {
			setXp(save.xp ?? 0);
			reachedRef.current = new Set(save.reached ?? []);
			setReached(new Set(reachedRef.current));
			unlockedRef.current = new Set(save.achievements ?? []);
			setUnlocked(new Set(unlockedRef.current));
			setMutedState(save.muted ?? true);
			setEngineMuted(save.muted ?? true);
			levelRef.current = levelFromXp(save.xp ?? 0).level;
		}
		setReady(true);

		const hour = new Date().getHours();
		if (hour >= 0 && hour < 5 && !unlockedRef.current.has("night-owl")) {
			const next = new Set(unlockedRef.current);
			next.add("night-owl");
			unlockedRef.current = next;
			setUnlocked(next);
		}
	}, []);

	useEffect(() => {
		if (!ready) return;
		const payload: SaveState = {
			v: SAVE_VERSION,
			xp,
			reached: [...reached],
			achievements: [...unlocked],
			muted,
		};
		try {
			window.localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
		} catch {
			/* storage blocked — progress simply is not kept */
		}
	}, [ready, xp, reached, unlocked, muted]);

	useEffect(() => {
		if (!ready) return;
		if (level.level > levelRef.current) {
			levelRef.current = level.level;
			play("levelup");
			pushToast({
				kind: "level",
				title: level.title,
				sub: `Level ${level.level}`,
				glyph: "▮",
			});
		}
	}, [level, ready, pushToast]);

	const unlock = useCallback(
		(id: string) => {
			if (unlockedRef.current.has(id)) return;
			const next = new Set(unlockedRef.current);
			next.add(id);
			unlockedRef.current = next;
			setUnlocked(next);

			const meta = achievementById.get(id);
			if (meta) {
				play("unlock");
				pushToast({
					kind: "achievement",
					title: meta.name,
					sub: meta.description,
					glyph: meta.glyph,
				});
			}
		},
		[pushToast],
	);

	const reachStop = useCallback(
		(id: string) => {
			const stop = stops.find((s) => s.id === id);
			if (!stop || reachedRef.current.has(id)) return;

			const next = new Set(reachedRef.current);
			next.add(id);
			reachedRef.current = next;
			setReached(next);
			setXp((v) => v + stop.xp);
			pushToast({ kind: "xp", title: `+${stop.xp} XP`, sub: stop.name });

			if (id === "origin") unlock("street-level");
			if (next.size >= stops.length) unlock("full-route");
		},
		[pushToast, unlock],
	);

	const toggleMute = useCallback(() => {
		setMutedState((prev) => {
			const next = !prev;
			setEngineMuted(next);
			if (!next) play("hover");
			return next;
		});
	}, []);

	const resetProgress = useCallback(() => {
		setXp(0);
		reachedRef.current = new Set();
		unlockedRef.current = new Set();
		setReached(new Set());
		setUnlocked(new Set());
		levelRef.current = 1;
		try {
			window.localStorage.removeItem(SAVE_KEY);
		} catch {
			/* ignore */
		}
		pushToast({
			kind: "info",
			title: "PROGRESS CLEARED",
			sub: "Back to the start",
		});
	}, [pushToast]);

	useEffect(() => {
		const seq = [
			"ArrowUp",
			"ArrowUp",
			"ArrowDown",
			"ArrowDown",
			"ArrowLeft",
			"ArrowRight",
			"ArrowLeft",
			"ArrowRight",
			"b",
			"a",
		];
		let i = 0;
		const onKey = (e: KeyboardEvent) => {
			const got = e.key.length === 1 ? e.key.toLowerCase() : e.key;
			if (got === seq[i]) {
				i += 1;
				if (i === seq.length) {
					i = 0;
					unlock("konami");
					setXp((v) => v + 40);
				}
			} else {
				i = got === seq[0] ? 1 : 0;
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [unlock]);

	const value = useMemo<GameContextValue>(
		() => ({
			ready,
			xp,
			level,
			reached,
			unlocked,
			muted,
			toggleMute,
			terminalOpen,
			setTerminalOpen,
			trophyOpen,
			setTrophyOpen,
			arcadeOpen,
			setArcadeOpen,
			toasts,
			pushToast,
			reachStop,
			unlock,
			resetProgress,
			sfx: play,
		}),
		[
			ready,
			xp,
			level,
			reached,
			unlocked,
			muted,
			toggleMute,
			terminalOpen,
			trophyOpen,
			arcadeOpen,
			toasts,
			pushToast,
			reachStop,
			unlock,
			resetProgress,
		],
	);

	return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}
