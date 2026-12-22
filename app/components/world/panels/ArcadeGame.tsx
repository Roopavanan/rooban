"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { play } from "@/app/game/sound";

const ROUND_MS = 20000;
const HS_KEY = "devquest.arcade.hiscore";

type Target = { id: number; x: number; y: number; life: number };

/** The unmarked cabinet: a 20-second reaction test hidden in the Mission Grid. */
const ArcadeGame = () => {
	const [running, setRunning] = useState(false);
	const [score, setScore] = useState(0);
	const [misses, setMisses] = useState(0);
	const [left, setLeft] = useState(ROUND_MS);
	const [targets, setTargets] = useState<Target[]>([]);
	const [hiScore, setHiScore] = useState(0);
	const seq = useRef(0);

	useEffect(() => {
		try {
			setHiScore(Number(window.localStorage.getItem(HS_KEY) || 0));
		} catch {
			/* storage blocked — high score simply is not kept */
		}
	}, []);

	const finish = useCallback(
		(final: number) => {
			setRunning(false);
			setTargets([]);
			if (final > hiScore) {
				setHiScore(final);
				try {
					window.localStorage.setItem(HS_KEY, String(final));
				} catch {
					/* ignore */
				}
			}
		},
		[hiScore],
	);

	useEffect(() => {
		if (!running) return;
		const started = Date.now();

		const timer = window.setInterval(() => {
			const remaining = ROUND_MS - (Date.now() - started);
			setLeft(Math.max(0, remaining));
			if (remaining <= 0) {
				setScore((s) => {
					finish(s);
					return s;
				});
			}
		}, 100);

		const spawner = window.setInterval(() => {
			seq.current += 1;
			const t: Target = {
				id: seq.current,
				x: 8 + Math.random() * 84,
				y: 12 + Math.random() * 74,
				life: Date.now(),
			};
			setTargets((prev) => [...prev.slice(-4), t]);
			window.setTimeout(() => {
				setTargets((prev) => {
					if (!prev.some((p) => p.id === t.id)) return prev;
					setMisses((m) => m + 1);
					return prev.filter((p) => p.id !== t.id);
				});
			}, 1150);
		}, 620);

		return () => {
			window.clearInterval(timer);
			window.clearInterval(spawner);
		};
	}, [running, finish]);

	const start = () => {
		setScore(0);
		setMisses(0);
		setLeft(ROUND_MS);
		setTargets([]);
		setRunning(true);
		play("open");
	};

	const hit = (id: number) => {
		setTargets((prev) => prev.filter((t) => t.id !== id));
		setScore((s) => s + 1);
		play("hover");
	};

	return (
		<div>
			<p className="mb-4 text-[14px] leading-relaxed text-white/70">
				An unmarked cabinet, still powered. Twenty seconds. Hit every node that
				surfaces before it decays.
			</p>

			<div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em]">
				<span className="text-neon-cyan">Score {score}</span>
				<span className="text-white/40">Missed {misses}</span>
				<span className="text-neon-amber">Best {hiScore}</span>
			</div>

			<div className="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
				<div
					className="h-full bg-neon-amber transition-[width] duration-100"
					style={{ width: `${(left / ROUND_MS) * 100}%` }}
				/>
			</div>

			<div className="relative h-[290px] w-full overflow-hidden border border-neon-amber/30 bg-void-900">
				<div
					aria-hidden="true"
					className="absolute inset-0 opacity-40"
					style={{
						backgroundImage:
							"linear-gradient(rgba(255,194,61,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(255,194,61,0.10) 1px, transparent 1px)",
						backgroundSize: "34px 34px",
					}}
				/>

				{running ? (
					targets.map((t) => (
						<button
							key={t.id}
							type="button"
							onClick={() => hit(t.id)}
							aria-label="Hit node"
							className="absolute h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-sm border-2 border-neon-amber bg-neon-amber/20 transition-transform hover:scale-110"
							style={{
								left: `${t.x}%`,
								top: `${t.y}%`,
								transform: "translate(-50%,-50%) rotate(45deg)",
								boxShadow: "0 0 20px rgba(255,194,61,0.6)",
							}}
						/>
					))
				) : (
					<div className="absolute inset-0 grid place-items-center">
						<div className="text-center">
							<p className="font-display text-[26px] font-black tracking-[0.2em] text-neon-amber">
								{score > 0 ? `${score} NODES` : "GRID RUNNER"}
							</p>
							<p className="mt-1 font-mono text-[11px] text-white/40">
								{score > 0
									? score >= hiScore
										? "New personal best"
										: `Best is ${hiScore}`
									: "20 seconds. Go."}
							</p>
							<button
								type="button"
								onClick={start}
								className="mt-5 border border-neon-amber px-6 py-2.5 font-display text-[12px] font-bold tracking-[0.24em] text-neon-amber transition-colors hover:bg-neon-amber hover:text-void-900"
							>
								{score > 0 ? "RUN AGAIN" : "INSERT COIN"}
							</button>
						</div>
					</div>
				)}
			</div>
		</div>
	);
};

export default ArcadeGame;
