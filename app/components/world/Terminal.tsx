"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { projects, technologies } from "@/app/constants";
import { blogs } from "@/app/constants/blog";
import { useJourney } from "@/app/city/journey";
import { stops } from "@/app/city/scene";
import { useGame } from "@/app/game/GameProvider";
import { achievements } from "@/app/game/progression";

type Line = { id: number; text: string; tone?: "in" | "err" | "ok" | "dim" };

const BANNER = [
	"ROOBAN//CITY console v2.0",
	'type "help" for commands · Esc to close',
];

const Terminal = () => {
	const {
		terminalOpen,
		setTerminalOpen,
		unlock,
		resetProgress,
		setArcadeOpen,
		toggleMute,
		muted,
		xp,
		level,
		reached,
		unlocked,
	} = useGame();
	const { scrollToStop } = useJourney();

	const router = useRouter();
	const [input, setInput] = useState("");
	const [lines, setLines] = useState<Line[]>(() =>
		BANNER.map((text, id) => ({ id, text, tone: "dim" as const })),
	);
	const [history, setHistory] = useState<string[]>([]);
	const [histIdx, setHistIdx] = useState(-1);
	const seq = useRef(BANNER.length);
	const inputRef = useRef<HTMLInputElement>(null);
	const scrollRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (terminalOpen) {
			unlock("code-archaeologist");
			window.setTimeout(() => inputRef.current?.focus(), 40);
		}
	}, [terminalOpen, unlock]);

	useEffect(() => {
		scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
	}, [lines]);

	const emit = (text: string, tone?: Line["tone"]) => {
		seq.current += 1;
		setLines((prev) => [...prev.slice(-120), { id: seq.current, text, tone }]);
	};
	const emitAll = (rows: string[], tone?: Line["tone"]) => {
		for (const r of rows) emit(r, tone);
	};

	const run = (raw: string) => {
		const cmd = raw.trim();
		if (!cmd) return;
		emit(`rooban@city:~$ ${cmd}`, "in");
		setHistory((h) => [...h, cmd]);
		setHistIdx(-1);

		const [head, ...rest] = cmd.split(/\s+/);
		const arg = rest.join(" ").toLowerCase().trim();
		const c = head.toLowerCase();

		switch (c) {
			case "help":
				emitAll([
					"whoami          operator identity",
					"ls [stops|missions|skills|posts]",
					"go <stop>       travel to a stop on the route",
					"open <mission>  open a project's live site",
					"blog            open the archive",
					"resume          download the pdf",
					"contact         travel to the Signal Tower",
					"xp              progression readout",
					"trophies        achievement list",
					"mute            toggle sound",
					"arcade          an old cabinet, still powered",
					"clear           wipe the console",
					"reset           wipe saved progress",
				]);
				break;

			case "whoami":
				emitAll(
					[
						"Roopavanan R  (Rooban)",
						"Front-end / Next.js developer · Pondicherry, India",
						"Currently: Yuvabe — Next.js Developer",
						"Also: digital marketing, Meta Ads, WordPress",
					],
					"ok",
				);
				break;

			case "ls": {
				if (!arg || arg.startsWith("stop")) {
					emitAll(stops.map((s, i) => `${s.tag}  ${s.id.padEnd(10)} ${s.name}`));
				} else if (arg.startsWith("mission") || arg.startsWith("project")) {
					emitAll(
						projects.map(
							(p, i) => `${String(i).padStart(2, "0")}  ${p.name.trim()}`,
						),
					);
				} else if (arg.startsWith("skill") || arg.startsWith("tech")) {
					emitAll(technologies.map((t) => `· ${t.name}`));
				} else if (arg.startsWith("post") || arg.startsWith("blog")) {
					emitAll(blogs.map((b) => `${b.date.padEnd(16)} ${b.title}`));
				} else {
					emit(`ls: unknown collection "${arg}"`, "err");
				}
				break;
			}

			case "cd":
			case "go":
			case "goto": {
				const i = stops.findIndex((s) => s.id === arg || s.tag === arg);
				if (i < 0) {
					emit(
						`no such stop: "${arg}". try: ${stops.map((s) => s.id).join(", ")}`,
						"err",
					);
					break;
				}
				emit(`travelling to ${stops[i].name}…`, "ok");
				setTerminalOpen(false);
				scrollToStop(i);
				break;
			}

			case "open": {
				const n = arg.replace(/[^a-z0-9]/g, "");
				const p = projects.find((x) =>
					x.name.toLowerCase().replace(/[^a-z0-9]/g, "").includes(n),
				);
				if (!p || !n) {
					emit(`no mission matching "${arg}"`, "err");
					break;
				}
				emit(`opening ${p.name.trim()}…`, "ok");
				window.open(p.deploy_link, "_blank", "noopener");
				break;
			}

			case "blog":
			case "archive":
				emit("opening the archive…", "ok");
				router.push("/blog");
				break;

			case "resume":
				emit("downloading resume.pdf…", "ok");
				window.open("/resume/rooban_profile.pdf", "_blank", "noopener");
				break;

			case "contact":
			case "hire":
				emit("travelling to the Signal Tower…", "ok");
				setTerminalOpen(false);
				scrollToStop(stops.length - 1);
				break;

			case "xp":
				emitAll(
					[
						`level ${level.level} — ${level.title}`,
						`xp ${xp}`,
						`stops reached ${reached.size}/${stops.length}`,
						level.next
							? `${level.toNext} xp to level ${level.next.level}`
							: "max level",
					],
					"ok",
				);
				break;

			case "trophies":
			case "achievements":
				emitAll(
					achievements.map((a) =>
						unlocked.has(a.id)
							? `[x] ${a.name} — ${a.description}`
							: `[ ] ${a.secret ? "??????" : a.name}`,
					),
				);
				break;

			case "mute":
				toggleMute();
				emit(muted ? "sound on" : "sound off", "ok");
				break;

			case "clear":
				seq.current = 0;
				setLines([]);
				break;

			case "reset":
				resetProgress();
				emit("save wiped.", "ok");
				break;

			case "arcade":
				emit("inserting coin…", "ok");
				setTerminalOpen(false);
				setArcadeOpen(true);
				break;

			case "sudo":
				emit("nice try.", "err");
				break;

			default:
				emit(`command not found: ${head}. try "help".`, "err");
		}
	};

	if (!terminalOpen) return null;

	return (
		<div className="pointer-events-auto fixed inset-x-0 top-0 z-[70] px-3 pt-[76px] sm:px-6 sm:pt-[92px]">
			<div className="panel-surface clip-corner mx-auto max-w-3xl border-neon-magenta/40">
				<div className="flex items-center justify-between border-b border-neon-magenta/20 px-4 py-2">
					<span className="font-mono text-[10px] uppercase tracking-[0.24em] text-neon-magenta">
						console
					</span>
					<button
						type="button"
						onClick={() => setTerminalOpen(false)}
						aria-label="Close console"
						className="font-mono text-[10px] text-white/40 hover:text-white"
					>
						ESC
					</button>
				</div>

				<div
					ref={scrollRef}
					className="neon-scroll h-[240px] overflow-y-auto px-4 py-3 font-mono text-[12px] leading-[1.65] sm:h-[300px]"
				>
					{lines.map((l) => (
						<p
							key={l.id}
							className={
								l.tone === "in"
									? "text-white/90"
									: l.tone === "err"
										? "text-neon-magenta"
										: l.tone === "ok"
											? "text-neon-lime"
											: "text-white/45"
							}
						>
							{l.text}
						</p>
					))}
				</div>

				<form
					onSubmit={(e) => {
						e.preventDefault();
						run(input);
						setInput("");
					}}
					className="flex items-center gap-2 border-t border-neon-magenta/20 px-4 py-2.5"
				>
					<span className="font-mono text-[12px] text-neon-magenta">
						rooban@city:~$
					</span>
					<input
						ref={inputRef}
						value={input}
						onChange={(e) => setInput(e.target.value)}
						onKeyDown={(e) => {
							if (e.key === "Escape") {
								e.preventDefault();
								setTerminalOpen(false);
							} else if (e.key === "ArrowUp") {
								e.preventDefault();
								const next =
									histIdx < 0 ? history.length - 1 : Math.max(0, histIdx - 1);
								if (history[next] !== undefined) {
									setHistIdx(next);
									setInput(history[next]);
								}
							} else if (e.key === "ArrowDown") {
								e.preventDefault();
								if (histIdx < 0) return;
								const next = histIdx + 1;
								if (next >= history.length) {
									setHistIdx(-1);
									setInput("");
								} else {
									setHistIdx(next);
									setInput(history[next]);
								}
							}
						}}
						spellCheck={false}
						autoComplete="off"
						aria-label="Console input"
						className="flex-1 bg-transparent font-mono text-[12px] text-white outline-none"
					/>
				</form>
			</div>
		</div>
	);
};

export default Terminal;
