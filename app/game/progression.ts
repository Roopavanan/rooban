import { stops } from "@/app/city/scene";
import type { Achievement } from "./types";

export type LevelBand = { level: number; xp: number; title: string };

/** Progression is tied to the journey: reaching places, and what you open. */
export const LEVELS: LevelBand[] = [
	{ level: 1, xp: 0, title: "ARRIVING" },
	{ level: 2, xp: 60, title: "STREET LEVEL" },
	{ level: 3, xp: 140, title: "DOWNTOWN" },
	{ level: 4, xp: 240, title: "UPTOWN" },
	{ level: 5, xp: 360, title: "SKYLINE" },
];

export const MAX_XP = stops.reduce((sum, s) => sum + s.xp, 0);

export function levelFromXp(xp: number) {
	let band = LEVELS[0];
	for (const l of LEVELS) if (xp >= l.xp) band = l;
	const next = LEVELS.find((l) => l.xp > xp);
	const floor = band.xp;
	const ceiling = next?.xp ?? band.xp;
	const progress = next ? (xp - floor) / (ceiling - floor) : 1;
	return {
		level: band.level,
		title: band.title,
		next,
		progress: Math.max(0, Math.min(1, progress)),
		toNext: next ? next.xp - xp : 0,
	};
}

export const achievements: Achievement[] = [
	{
		id: "street-level",
		name: "Street Level",
		description: "Leave the skyline and land on the road.",
		glyph: "▸",
	},
	{
		id: "full-route",
		name: "The Whole Walk",
		description: "Reach all seven stops on the route.",
		glyph: "◈",
	},
	{
		id: "deep-diver",
		name: "Deep Diver",
		description: "Open a full mission briefing.",
		glyph: "⇩",
	},
	{
		id: "archivist",
		name: "Archivist",
		description: "Open something from the Archive.",
		glyph: "▤",
	},
	{
		id: "sightseer",
		name: "Sightseer",
		description: "Stop and look around a plaza.",
		glyph: "◉",
		secret: true,
	},
	{
		id: "code-archaeologist",
		name: "Code Archaeologist",
		description: "Find the console buried in the city.",
		glyph: "⌘",
		secret: true,
	},
	{
		id: "konami",
		name: "Cheat Code",
		description: "Some sequences never go out of style.",
		glyph: "✦",
		secret: true,
	},
	{
		id: "night-owl",
		name: "Night Owl",
		description: "Walk the city between midnight and 5am.",
		glyph: "☾",
		secret: true,
	},
	{
		id: "signal-sent",
		name: "Signal Sent",
		description: "Transmit a message from the Signal Tower.",
		glyph: "✉",
	},
];

export const achievementById = new Map(achievements.map((a) => [a.id, a]));
