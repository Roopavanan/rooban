"use client";

import Link from "next/link";

const SiteFooter = () => {
	const year = new Date().getFullYear();

	return (
		<footer className="border-t border-white/[0.06] px-5 py-10 sm:px-8">
			<div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
				<p className="font-mono text-[11px] text-white/35">
					© {year} Roopavanan R · Pondicherry, India
				</p>

				<div className="flex items-center gap-6">
					<a
						href="mailto:roopavanan1009@gmail.com"
						className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45 transition-colors hover:text-neon-cyan"
					>
						Say hello
					</a>
					<Link
						href="/#top"
						className="font-mono text-[11px] uppercase tracking-[0.2em] text-neon-magenta transition-colors hover:text-white"
					>
						↑ Back to the skyline
					</Link>
				</div>
			</div>

			{/* Required by the CC-BY-4.0 license of the 3D city on the home page. */}
			<p className="mx-auto mt-6 max-w-7xl text-center font-mono text-[10px] leading-relaxed text-white/30 sm:text-left">
				3D city: based on{" "}
				<a
					href="https://sketchfab.com/3d-models/cybercity-2099-v2-3b61335c2a004a9ea31c8dab59471222"
					target="_blank"
					rel="noopener noreferrer"
					className="underline decoration-white/20 underline-offset-2 hover:text-white/60"
				>
					&ldquo;CyberCity_2099_V2&rdquo;
				</a>{" "}
				by{" "}
				<a
					href="https://sketchfab.com/Animateria"
					target="_blank"
					rel="noopener noreferrer"
					className="underline decoration-white/20 underline-offset-2 hover:text-white/60"
				>
					Animateria
				</a>
				, licensed under{" "}
				<a
					href="http://creativecommons.org/licenses/by/4.0/"
					target="_blank"
					rel="noopener noreferrer"
					className="underline decoration-white/20 underline-offset-2 hover:text-white/60"
				>
					CC-BY-4.0
				</a>
				.
			</p>
		</footer>
	);
};

export default SiteFooter;
