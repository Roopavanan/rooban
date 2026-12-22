"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useGame } from "@/app/game/GameProvider";

const accentFor = (kind: string) => {
	switch (kind) {
		case "achievement":
			return "#ffc23d";
		case "level":
			return "#ff3ec8";
		case "xp":
			return "#22e4ff";
		default:
			return "#7dff9b";
	}
};

const Toasts = () => {
	const { toasts } = useGame();

	return (
		<div className="pointer-events-none fixed bottom-6 left-1/2 z-[60] flex w-[min(92vw,380px)] -translate-x-1/2 flex-col items-center gap-2">
			<AnimatePresence initial={false}>
				{toasts.map((t) => {
					const accent = accentFor(t.kind);
					return (
						<motion.div
							key={t.key}
							initial={{ opacity: 0, y: 16, scale: 0.96 }}
							animate={{ opacity: 1, y: 0, scale: 1 }}
							exit={{ opacity: 0, y: -8, scale: 0.98 }}
							transition={{ type: "spring", stiffness: 320, damping: 26 }}
							className="hud-surface clip-corner-sm flex w-full items-center gap-3 px-3.5 py-2.5"
							style={{ borderColor: `${accent}66` }}
						>
							<span
								className="grid h-7 w-7 shrink-0 place-items-center rounded-sm font-display text-[13px]"
								style={{ background: `${accent}22`, color: accent }}
							>
								{t.glyph ?? "+"}
							</span>
							<div className="min-w-0">
								<p
									className="truncate font-display text-[12px] font-bold tracking-[0.16em]"
									style={{ color: accent }}
								>
									{t.title}
								</p>
								{t.sub && (
									<p className="truncate font-mono text-[10px] text-white/45">
										{t.sub}
									</p>
								)}
							</div>
						</motion.div>
					);
				})}
			</AnimatePresence>
		</div>
	);
};

export default Toasts;
