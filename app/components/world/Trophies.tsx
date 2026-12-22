"use client";

import { useGame } from "@/app/game/GameProvider";
import { achievements } from "@/app/game/progression";

const Trophies = () => {
	const { trophyOpen, setTrophyOpen, unlocked, resetProgress } = useGame();
	if (!trophyOpen) return null;

	return (
		<aside
			aria-label="Achievements"
			className="pointer-events-auto fixed right-3 top-[68px] z-[60] w-[288px] sm:right-5 sm:top-[80px] sm:w-[340px]"
		>
			<div className="panel-surface clip-corner neon-scroll max-h-[68vh] overflow-y-auto p-4">
				<div className="mb-3 flex items-center justify-between">
					<h2 className="font-display text-[13px] font-bold tracking-[0.26em] text-neon-amber">
						ACHIEVEMENTS
					</h2>
					<button
						type="button"
						onClick={() => setTrophyOpen(false)}
						aria-label="Close achievements"
						className="font-mono text-[11px] text-white/40 hover:text-white"
					>
						✕
					</button>
				</div>

				<p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
					{unlocked.size} / {achievements.length} unlocked
				</p>

				<ul className="space-y-2">
					{achievements.map((a) => {
						const got = unlocked.has(a.id);
						const blind = a.secret && !got;
						return (
							<li
								key={a.id}
								className="clip-corner-sm flex items-start gap-3 px-3 py-2.5"
								style={{
									background: got
										? "rgba(255,194,61,0.09)"
										: "rgba(255,255,255,0.03)",
									border: got
										? "1px solid rgba(255,194,61,0.35)"
										: "1px solid rgba(255,255,255,0.07)",
								}}
							>
								<span
									className={`font-display text-[16px] ${
										got ? "text-neon-amber" : "text-white/20"
									}`}
								>
									{blind ? "?" : a.glyph}
								</span>
								<div>
									<p
										className={`font-display text-[12px] tracking-wide ${
											got ? "text-white" : "text-white/45"
										}`}
									>
										{blind ? "??????" : a.name}
									</p>
									<p className="font-mono text-[10px] leading-relaxed text-white/35">
										{blind ? "Hidden — find it in the grid." : a.description}
									</p>
								</div>
							</li>
						);
					})}
				</ul>

				<button
					type="button"
					onClick={resetProgress}
					className="mt-4 w-full border border-white/10 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 transition-colors hover:border-neon-magenta/50 hover:text-neon-magenta"
				>
					Wipe save data
				</button>
			</div>
		</aside>
	);
};

export default Trophies;
