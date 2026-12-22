"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { useJourney } from "@/app/city/journey";
import type { Stop } from "@/app/city/scene";

type Props = {
	stop: Stop;
	/** travel length in viewport heights — longer stops let the camera pan */
	length?: number;
	sticky?: boolean;
	align?: "left" | "right" | "center";
	/** drop the panel chrome (used by the opening shot) */
	bare?: boolean;
	children: React.ReactNode;
};

/**
 * One place on the route. The section registers itself so the camera rig can
 * pin its arrival to wherever this content actually sits on the page — the two
 * stay in sync however the content reflows.
 */
const StopSection = ({
	stop,
	length = 1.3,
	sticky,
	align,
	bare,
	children,
}: Props) => {
	const ref = useRef<HTMLElement>(null);
	const { registerSection, measure } = useJourney();

	useEffect(() => {
		registerSection(stop.id, ref.current);
		measure();
		return () => registerSection(stop.id, null);
	}, [registerSection, measure, stop.id]);

	const side = align ?? stop.side;
	const justify =
		side === "center"
			? "justify-center"
			: side === "left"
				? "justify-start"
				: "justify-end";

	return (
		<section
			ref={ref}
			id={stop.anchor}
			aria-label={stop.name}
			/* Centred once the panel comfortably fits; on phones it starts at the
			   top so a tall panel scrolls naturally instead of being clipped. */
			className="relative flex items-start py-24 lg:items-center lg:py-0"
			style={{ minHeight: `${length * 100}vh` }}
		>
			<div
				/* On wide screens left-hand panels step clear of the route rail. */
				className={`mx-auto flex w-full max-w-7xl px-5 pb-16 sm:px-8 lg:pb-0 ${justify} ${
					side === "left" ? "xl:pl-28" : ""
				}`}
			>
				<motion.div
					initial={{ y: 30 }}
					whileInView={{ y: 0 }}
					viewport={{ once: true, amount: 0.15 }}
					transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
					className={`pointer-events-auto w-full ${
						side === "center" ? "max-w-3xl text-center" : "max-w-xl"
					} ${sticky ? "sticky top-24" : ""}`}
				>
					<div
						className={
							bare
								? "rounded-sm bg-void-900/45 px-4 py-8 backdrop-blur-[3px] sm:px-8"
								: "panel-glass clip-corner p-6 sm:p-8"
						}
					>
						{!bare && (
							<div className="mb-5 flex items-center gap-3">
								<span
									className="font-mono text-[11px] font-bold tracking-[0.3em]"
									style={{ color: stop.accent }}
								>
									{stop.tag}
								</span>
								<span className="h-px flex-1 bg-white/10" />
								<span className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/40">
									{stop.name}
								</span>
							</div>
						)}
						{children}
					</div>
				</motion.div>
			</div>
		</section>
	);
};

export default StopSection;
