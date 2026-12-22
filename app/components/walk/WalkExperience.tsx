"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { Component, type ReactNode, useEffect, useState } from "react";
import { useJourney } from "@/app/city/journey";
import { cityLoad, useCityLoad } from "@/app/city/loadState";
import { stops } from "@/app/city/scene";
import SiteFooter from "@/app/components/SiteFooter";
import SiteHeader from "@/app/components/SiteHeader";
import Terminal from "@/app/components/world/Terminal";
import Toasts from "@/app/components/world/Toasts";
import Trophies from "@/app/components/world/Trophies";
import ArcadeGame from "@/app/components/world/panels/ArcadeGame";
import BossContact from "@/app/components/world/panels/BossContact";
import {
	experiences,
	projects,
	services,
	technologies,
	testimonials,
} from "@/app/constants";
import { blogs } from "@/app/constants/blog";
import { useGame } from "@/app/game/GameProvider";
import StopSection from "./StopSection";

/* WebGL never blocks first paint, and never runs on the server. */
const CityCanvas = dynamic(() => import("@/app/city/CityCanvas"), {
	ssr: false,
	loading: () => null,
});

const SERVICE_COPY: Record<string, string> = {
	"Business Development":
		"Positioning, funnels and the strategy that connects a website to revenue. At Digi Pondi this contributed to a recorded +64.25% growth.",
	"Full Stack Web Development":
		"Next.js, React, TypeScript and Tailwind on the front, REST and Supabase behind it — marketing sites, admin panels, e-commerce and booking flows.",
	"Digital Marketing":
		"SEO and answer-engine optimisation, social media, and Meta Ads campaigns built for performance rather than vanity metrics.",
	"Forex Trading":
		"An ongoing study of ICT-based trading methodology — kept honest by treating it as learning rather than a service.",
};

const TIERS: string[][] = [
	["HTML 5", "CSS 3", "JavaScript"],
	["TypeScript", "React JS", "Tailwind CSS", "bootstrap"],
	["Next.JS", "Redux Toolkit", "Three JS", "wordpress"],
	["git", "figma"],
];

/* ------------------------------------------------------------- city layer */

/**
 * If the model or WebGL fails, the page must keep working: drop the canvas and
 * leave the CSS skyline behind the content.
 */
class CityErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
	state = { failed: false };

	static getDerivedStateFromError() {
		return { failed: true };
	}

	componentDidCatch() {
		cityLoad.set({ failed: true });
	}

	render() {
		return this.state.failed ? null : this.props.children;
	}
}

function LoadingPill({ progress }: { progress: number }) {
	return (
		<div
			role="status"
			aria-live="polite"
			className="hud-surface clip-corner-sm pointer-events-none fixed bottom-4 left-4 z-40 w-44 px-3 py-2"
		>
			<p className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/50">
				Loading the city · {progress}%
			</p>
			<div className="mt-1.5 h-[3px] w-full overflow-hidden bg-white/10">
				<div
					className="h-full bg-gradient-to-r from-neon-cyan to-neon-magenta transition-[width] duration-300"
					style={{ width: `${Math.max(4, progress)}%` }}
				/>
			</div>
		</div>
	);
}

function CityLayer() {
	const { lookHandlers, lookEnabled, looking } = useJourney();
	const { ready, failed, progress } = useCityLoad();
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		/* Let the HTML paint and settle before standing up a WebGL context. */
		const id = window.setTimeout(() => setMounted(true), 120);
		return () => window.clearTimeout(id);
	}, []);

	return (
		<div
			className="skyline-fallback fixed inset-0 z-0"
			data-city={ready ? "ready" : failed ? "failed" : "loading"}
			style={{
				cursor: looking ? "grabbing" : lookEnabled ? "grab" : "default",
				/* Horizontal drags turn the camera; vertical drags still scroll the
				   page, so look and scroll never fight on touch. */
				touchAction: "pan-y",
			}}
			onPointerDown={lookHandlers.onPointerDown}
			onPointerMove={lookHandlers.onPointerMove}
			onPointerUp={lookHandlers.onPointerUp}
			onPointerCancel={lookHandlers.onPointerUp}
		>
			{/* The canvas renders from the start but only fades in once the city
			    itself has arrived, so nobody watches an empty sky load. */}
			<div
				className="absolute inset-0 transition-opacity duration-1000"
				style={{ opacity: ready ? 1 : 0 }}
			>
				<CityErrorBoundary>{mounted && <CityCanvas />}</CityErrorBoundary>
			</div>
			{mounted && !ready && !failed && <LoadingPill progress={progress} />}
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 bg-gradient-to-b from-void-900/70 via-transparent to-void-900/80"
			/>
		</div>
	);
}

/* ---------------------------------------------------------- progress rail */

function ProgressRail() {
	const { active, scrollToStop } = useJourney();
	const { reached } = useGame();

	return (
		<nav
			aria-label="Route"
			className="pointer-events-auto fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 xl:block"
		>
			<ol className="flex flex-col gap-1.5">
				{stops.map((s, i) => {
					const on = i === active;
					const seen = reached.has(s.id);
					return (
						<li key={s.id}>
							<button
								type="button"
								onClick={() => scrollToStop(i)}
								className="group flex items-center gap-3 py-1"
								aria-current={on ? "true" : undefined}
							>
								<span
									className="grid h-6 w-6 shrink-0 place-items-center rounded-full border font-mono text-[9px] transition-all"
									style={{
										borderColor: on ? s.accent : "rgba(255,255,255,0.18)",
										background: on ? s.accent : seen ? `${s.accent}22` : "transparent",
										color: on ? "#04050d" : "rgba(255,255,255,0.5)",
										boxShadow: on ? `0 0 16px ${s.accent}88` : "none",
									}}
								>
									{s.tag}
								</span>
								<span
									className={`font-mono text-[10px] uppercase tracking-[0.22em] transition-all ${
										on
											? "translate-x-0 opacity-100"
											: "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
									}`}
									style={{ color: on ? s.accent : "#fff" }}
								>
									{s.name}
								</span>
							</button>
						</li>
					);
				})}
			</ol>
		</nav>
	);
}

/* ------------------------------------------------------------------ tools */

function WalkTools() {
	const {
		muted,
		toggleMute,
		trophyOpen,
		setTrophyOpen,
		terminalOpen,
		setTerminalOpen,
		level,
		xp,
	} = useGame();

	const btn =
		"hud-surface clip-corner-sm grid h-8 w-8 place-items-center font-display text-[12px] transition-colors sm:h-9 sm:w-9 sm:text-[13px]";

	return (
		<div className="pointer-events-auto fixed bottom-3 right-3 z-40 flex items-center gap-1.5 sm:bottom-4 sm:right-4 sm:gap-2">
			<span className="hud-surface clip-corner-sm hidden px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-neon-cyan/80 sm:block">
				Lv.{level.level} {level.title} · {xp} XP
			</span>
			<button
				type="button"
				onClick={() => setTrophyOpen(!trophyOpen)}
				aria-label="Achievements"
				aria-pressed={trophyOpen}
				className={btn}
				style={{
					color: trophyOpen ? "#04050d" : "#ffc23d",
					background: trophyOpen ? "#ffc23d" : undefined,
					borderColor: "rgba(255,194,61,0.45)",
				}}
			>
				★
			</button>
			<button
				type="button"
				onClick={() => setTerminalOpen(!terminalOpen)}
				aria-label="Console"
				aria-pressed={terminalOpen}
				className={btn}
				style={{
					color: terminalOpen ? "#04050d" : "#ff3ec8",
					background: terminalOpen ? "#ff3ec8" : undefined,
					borderColor: "rgba(255,62,200,0.45)",
				}}
			>
				›_
			</button>
			<button
				type="button"
				onClick={toggleMute}
				aria-label={muted ? "Sound off" : "Sound on"}
				aria-pressed={!muted}
				className={btn}
				style={{
					color: muted ? "#7dff9b" : "#04050d",
					background: muted ? undefined : "#7dff9b",
					borderColor: "rgba(125,255,155,0.45)",
				}}
			>
				♪
			</button>
		</div>
	);
}

function LookHint() {
	const { lookEnabled, looking, active } = useJourney();
	const show = lookEnabled && !looking && active > 0;

	return (
		<div
			aria-hidden="true"
			className={`pointer-events-none fixed bottom-14 left-1/2 z-40 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.24em] text-white/40 transition-opacity duration-500 sm:bottom-4 ${
				show ? "opacity-100" : "opacity-0"
			}`}
		>
			{/* Phones get the short form so it never wraps into the tool buttons. */}
			<span className="sm:hidden">swipe sideways · 360° look</span>
			<span className="hidden sm:inline">
				drag to look — full 360° · scroll to keep walking
			</span>
		</div>
	);
}

/* --------------------------------------------------------------- sections */

const Lead = ({ children }: { children: React.ReactNode }) => (
	<p className="text-[15px] leading-[1.85] text-white/70">{children}</p>
);

const Tag = ({ children }: { children: React.ReactNode }) => (
	<span className="border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/60">
		{children}
	</span>
);

/* ------------------------------------------------------------------ shell */

const WalkExperience = () => {
	const { active, parked, looking } = useJourney();
	const { reachStop, unlock, arcadeOpen, setArcadeOpen } = useGame();

	useEffect(() => {
		if (parked) reachStop(stops[active].id);
	}, [active, parked, reachStop]);

	useEffect(() => {
		if (looking) unlock("sightseer");
	}, [looking, unlock]);

	return (
		<>
			<CityLayer />
			<SiteHeader />
			<ProgressRail />
			<WalkTools />
			<LookHint />
			<Toasts />
			<Trophies />
			<Terminal />

			{arcadeOpen && (
				<div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
					{/* biome-ignore lint/a11y/useKeyWithClickEvents: the close button below is the keyboard path */}
					<div
						className="absolute inset-0 bg-void-900/85 backdrop-blur-sm"
						onClick={() => setArcadeOpen(false)}
						aria-hidden="true"
					/>
					<div className="panel-surface clip-corner relative w-full max-w-2xl p-6">
						<div className="mb-4 flex items-center justify-between">
							<h2 className="font-display text-[16px] font-bold tracking-[0.2em] text-neon-amber">
								GRID RUNNER
							</h2>
							<button
								type="button"
								onClick={() => setArcadeOpen(false)}
								className="border border-white/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/60"
							>
								Close
							</button>
						</div>
						<ArcadeGame />
					</div>
				</div>
			)}

			{/* The route. Everything below is ordinary scrolling DOM. It lets the
			    pointer fall through to the city everywhere except the panels
			    themselves, so a drag on open space turns the camera. */}
			<main className="pointer-events-none relative z-10">
				{/* 00 — the approach */}
				<StopSection stop={stops[0]} length={1.25} align="center" bare>
					<p className="font-mono text-[11px] uppercase tracking-[0.34em] text-neon-cyan">
						Pondicherry, India · available for work
					</p>
					<h1 className="mt-4 font-display text-[42px] font-black leading-[1.03] tracking-tight text-white sm:text-[76px]">
						ROOBAN
						<span className="block text-neon-cyan glow-cyan">builds the web.</span>
					</h1>
					<p className="mx-auto mt-5 max-w-xl text-[16px] leading-[1.85] text-white/70">
						Front-end and Next.js developer shipping responsive products, admin
						panels and marketing sites — with a digital marketing background that
						keeps the work pointed at business outcomes.
					</p>
					<div className="mt-8 flex flex-wrap justify-center gap-3">
						<Link
							href="#project"
							className="clip-corner bg-neon-cyan px-6 py-3.5 font-display text-[12px] font-bold tracking-[0.2em] text-void-900 transition-opacity hover:opacity-90"
						>
							SEE THE WORK
						</Link>
						<Link
							href="#contact"
							className="clip-corner border border-white/20 px-6 py-3.5 font-display text-[12px] font-bold tracking-[0.2em] text-white/85 transition-colors hover:border-neon-magenta/60 hover:text-neon-magenta"
						>
							GET IN TOUCH
						</Link>
						<a
							href="/resume/rooban_profile.pdf"
							target="_blank"
							rel="noopener noreferrer"
							className="clip-corner border border-white/20 px-6 py-3.5 font-display text-[12px] font-bold tracking-[0.2em] text-white/85 transition-colors hover:border-neon-lime/60 hover:text-neon-lime"
						>
							RESUME ⇩
						</a>
					</div>
					<p className="mt-10 font-mono text-[10px] uppercase tracking-[0.3em] text-white/35">
						scroll to walk the city ↓
					</p>
				</StopSection>

				{/* 01 — origin plaza */}
				<StopSection stop={stops[1]} length={1.4}>
					<h2 className="font-display text-[26px] font-black text-white sm:text-[34px]">
						Origin
					</h2>
					<div className="mt-4">
						<Lead>
							I&apos;m a Lead Front-End Developer building modern, responsive web
							applications with Next.js, React, Tailwind CSS and Framer Motion. A
							foundation in UI/UX and digital marketing lets me bridge design and
							business goals, and my experience extends into business development,
							where I&apos;ve contributed to brand growth through strategic digital
							initiatives.
						</Lead>
					</div>
					<ul className="mt-6 space-y-3">
						{services.map((s) => (
							<li key={s.title} className="flex gap-3.5">
								<Image
									src={s.icon}
									width={30}
									height={30}
									alt=""
									className="mt-0.5 h-[30px] w-[30px] shrink-0 object-contain opacity-80"
								/>
								<div>
									<p className="font-display text-[13px] font-bold text-white">
										{s.title}
									</p>
									<p className="mt-0.5 text-[13px] leading-relaxed text-white/55">
										{SERVICE_COPY[s.title]}
									</p>
								</div>
							</li>
						))}
					</ul>
				</StopSection>

				{/* 02 — campaign avenue */}
				<StopSection stop={stops[2]} length={1.5}>
					<h2 className="font-display text-[26px] font-black text-white sm:text-[34px]">
						Campaign log
					</h2>
					<div className="mt-4">
						<Lead>
							Two employment campaigns, with the outcomes recorded rather than
							implied.
						</Lead>
					</div>
					<div className="mt-6 space-y-5">
						{experiences.map((e) => (
							<article
								key={e.company_name}
								className="border-l-2 border-neon-amber/40 pl-4"
							>
								<div className="flex items-center gap-3">
									<div
										className="grid h-9 w-9 shrink-0 place-items-center rounded-full"
										style={{ background: e.iconBg }}
									>
										<Image
											src={e.icon}
											width={22}
											height={22}
											alt=""
											className="object-contain"
										/>
									</div>
									<div>
										<h3 className="font-display text-[14px] font-bold text-white">
											{e.title}
										</h3>
										<p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neon-amber/80">
											{e.company_name} · {e.date}
										</p>
									</div>
								</div>
								<ul className="mt-3 space-y-2">
									{e.points.map((p) => (
										<li key={p} className="flex gap-2.5">
											<span className="mt-[7px] h-1 w-1 shrink-0 rotate-45 bg-neon-amber/70" />
											<span className="text-[13px] leading-relaxed text-white/60">
												{p}
											</span>
										</li>
									))}
								</ul>
							</article>
						))}
					</div>
				</StopSection>

				{/* 03 — the arsenal */}
				<StopSection stop={stops[3]} length={1.35}>
					<h2 className="font-display text-[26px] font-black text-white sm:text-[34px]">
						Arsenal
					</h2>
					<div className="mt-4">
						<Lead>
							The stack, arranged the way it was learned — foundations first, and
							what they unlock below.
						</Lead>
					</div>
					<div className="mt-6 space-y-3">
						{TIERS.map((tier, ti) => (
							<div key={tier.join()}>
								<div className="flex flex-wrap gap-2">
									{tier.map((name) => {
										const t = technologies.find((x) => x.name === name);
										if (!t) return null;
										return (
											<span
												key={name}
												className="clip-corner-sm flex items-center gap-2 border border-neon-lime/25 bg-neon-lime/[0.05] px-3 py-2"
											>
												<Image src={t.icon} width={18} height={18} alt="" />
												<span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/75">
													{t.name}
												</span>
											</span>
										);
									})}
								</div>
								{ti < TIERS.length - 1 && (
									<div
										aria-hidden="true"
										className="ml-3 mt-1.5 h-3 w-px bg-gradient-to-b from-neon-lime/50 to-transparent"
									/>
								)}
							</div>
						))}
					</div>
				</StopSection>

				{/* 04 — mission district */}
				<StopSection stop={stops[4]} length={2.4} sticky>
					<h2 className="font-display text-[26px] font-black text-white sm:text-[34px]">
						Mission grid
					</h2>
					<div className="mt-4">
						<Lead>
							Eleven deployed builds — they&apos;re the billboards lighting up the
							street. Four carry a full briefing.
						</Lead>
					</div>
					<ul className="neon-scroll mt-6 max-h-[46vh] space-y-2 overflow-y-auto pr-1">
						{projects.map((p) => (
							<li key={p.name}>
								<Link
									href={p.slug ? `/projects/${p.slug}` : p.deploy_link}
									{...(p.slug
										? {}
										: { target: "_blank", rel: "noopener noreferrer" })}
									onClick={() => p.slug && unlock("deep-diver")}
									className="clip-corner-sm block border border-white/10 px-4 py-3 transition-colors hover:border-neon-magenta/50"
								>
									<div className="flex items-baseline justify-between gap-3">
										<span className="font-display text-[13px] font-bold text-white">
											{p.name.trim()}
										</span>
										<span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.18em] text-neon-magenta/80">
											{p.slug ? "Briefing" : p.platform}
										</span>
									</div>
									<p className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-white/50">
										{p.description}
									</p>
									<div className="mt-2 flex flex-wrap gap-1.5">
										{p.tags.map((t) => (
											<Tag key={t.name}>{t.name}</Tag>
										))}
									</div>
								</Link>
							</li>
						))}
					</ul>
				</StopSection>

				{/* 05 — the archive */}
				<StopSection stop={stops[5]} length={1.4}>
					<h2 className="font-display text-[26px] font-black text-white sm:text-[34px]">
						Archive
					</h2>
					<div className="mt-4">
						<Lead>
							Writing on frontend engineering, animation security and search.
						</Lead>
					</div>
					<ul className="mt-6 space-y-2">
						{blogs.map((b) => (
							<li key={b.slug}>
								<Link
									href={`/blog/${b.slug}`}
									onClick={() => unlock("archivist")}
									className="clip-corner-sm flex gap-3 border border-white/10 p-3 transition-colors hover:border-neon-violet/50"
								>
									<div className="relative h-[62px] w-[92px] shrink-0 overflow-hidden">
										<Image
											src={b.image}
											alt=""
											fill
											sizes="92px"
											className="object-cover"
										/>
									</div>
									<div className="min-w-0">
										<p className="font-mono text-[9px] uppercase tracking-[0.2em] text-neon-violet/80">
											{b.date}
										</p>
										<p className="mt-0.5 font-display text-[12.5px] font-bold leading-snug text-white">
											{b.title}
										</p>
									</div>
								</Link>
							</li>
						))}
					</ul>

					<p className="mt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">
						Elsewhere
					</p>
					<div className="mt-2 flex flex-wrap gap-2">
						{testimonials.map((t) => (
							<a
								key={t.id}
								href={t.link}
								target="_blank"
								rel="noopener noreferrer"
								className="clip-corner-sm grid h-10 w-10 place-items-center border border-white/12 transition-colors hover:border-neon-cyan/50"
								title={t.testimonial}
							>
								<Image
									src={t.image}
									width={20}
									height={20}
									alt=""
									className="object-contain"
								/>
							</a>
						))}
					</div>
				</StopSection>

				{/* 06 — signal tower */}
				<StopSection stop={stops[6]} length={1.6}>
					<h2 className="font-display text-[26px] font-black text-white sm:text-[34px]">
						Open a channel
					</h2>
					<div className="mt-4">
						<Lead>
							Freelance work, full-time roles or a second opinion on a build — all
							welcome.
						</Lead>
					</div>
					<div className="mt-6">
						<BossContact />
					</div>
					<div className="mt-6 grid gap-2 sm:grid-cols-2">
						{[
							["Email", "roopavanan1009@gmail.com", "mailto:roopavanan1009@gmail.com"],
							[
								"LinkedIn",
								"roopavanan-r",
								"https://www.linkedin.com/in/roopavanan-r-01094121a",
							],
						].map(([k, v, href]) => (
							<a
								key={k}
								href={href}
								target="_blank"
								rel="noopener noreferrer"
								className="clip-corner-sm flex items-center justify-between border border-white/10 px-3 py-2.5 transition-colors hover:border-neon-cyan/50"
							>
								<span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/40">
									{k}
								</span>
								<span className="truncate pl-2 font-display text-[12px] text-white/85">
									{v}
								</span>
							</a>
						))}
					</div>
				</StopSection>

				<div className="pointer-events-auto relative bg-void-900/85 backdrop-blur-sm">
					<SiteFooter />
				</div>
			</main>
		</>
	);
};

export default WalkExperience;
