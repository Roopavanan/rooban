"use client";

import Link from "next/link";
import { useState } from "react";

const NAV = [
	{ label: "Origin", href: "/#about" },
	{ label: "Campaign", href: "/#work" },
	{ label: "Arsenal", href: "/#tech" },
	{ label: "Missions", href: "/#project" },
	{ label: "Archive", href: "/blog" },
	{ label: "Contact", href: "/#contact" },
];

/** One header for every route — home, blog and case studies. */
const SiteHeader = () => {
	const [open, setOpen] = useState(false);

	return (
		<header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-void-900/80 backdrop-blur-md">
			<nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8">
				<Link href="/" className="flex items-center gap-2.5">
					<span className="grid h-8 w-8 place-items-center rotate-45 border border-neon-cyan/60 bg-neon-cyan/10">
						<span className="-rotate-45 font-display text-[13px] font-black text-neon-cyan">
							R
						</span>
					</span>
					<span className="font-display text-[14px] font-bold tracking-[0.22em] text-white">
						ROOBAN
					</span>
				</Link>

				<ul className="hidden items-center gap-7 lg:flex">
					{NAV.map((n) => (
						<li key={n.label}>
							<Link
								href={n.href}
								className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/50 transition-colors hover:text-neon-cyan"
							>
								{n.label}
							</Link>
						</li>
					))}
				</ul>

				<div className="flex items-center gap-2">
					<a
						href="/resume/rooban_profile.pdf"
						target="_blank"
						rel="noopener noreferrer"
						className="clip-corner-sm border border-neon-cyan/50 bg-neon-cyan/10 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-neon-cyan transition-colors hover:bg-neon-cyan hover:text-void-900 sm:px-4 sm:text-[11px]"
					>
						Resume ⇩
					</a>
					<button
						type="button"
						onClick={() => setOpen((v) => !v)}
						aria-label="Toggle menu"
						aria-expanded={open}
						className="grid h-9 w-9 place-items-center border border-white/12 font-mono text-[13px] text-white/70 lg:hidden"
					>
						{open ? "✕" : "☰"}
					</button>
				</div>
			</nav>

			{open && (
				<ul className="border-t border-white/[0.06] bg-void-800/95 px-5 py-3 lg:hidden">
					{NAV.map((n) => (
						<li key={n.label}>
							<Link
								href={n.href}
								onClick={() => setOpen(false)}
								className="block py-2.5 font-mono text-[12px] uppercase tracking-[0.18em] text-white/60"
							>
								{n.label}
							</Link>
						</li>
					))}
				</ul>
			)}
		</header>
	);
};

export default SiteHeader;
