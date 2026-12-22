"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import SiteFooter from "@/app/components/SiteFooter";
import SiteHeader from "@/app/components/SiteHeader";
import { blogs } from "@/app/constants/blog";

export default function BlogPage() {
	return (
		<div className="bg-void-900">
			<SiteHeader />

			<main className="bg-neon-glow relative min-h-screen pt-28 sm:pt-36">
				<div
					className="bg-neon-grid absolute inset-0 h-[420px] opacity-60"
					aria-hidden="true"
				/>

				<div className="relative mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28">
					<nav
						aria-label="Breadcrumb"
						className="mb-10 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white/35"
					>
						<Link href="/" className="transition-colors hover:text-neon-cyan">
							Home
						</Link>
						<span>/</span>
						<span className="text-white/70">Archive</span>
					</nav>

					<motion.div
						initial={{ y: 20 }}
						animate={{ y: 0 }}
						transition={{ duration: 0.5 }}
					>
						<p className="font-mono text-[11px] uppercase tracking-[0.32em] text-neon-violet">
							Data vault
						</p>
						<h1 className="mt-2 font-display text-[34px] font-black tracking-tight text-white sm:text-[56px]">
							Archive
						</h1>
						<p className="mt-4 max-w-2xl text-[15px] leading-[1.85] text-white/60">
							Long-form writing on frontend engineering, animation security, SEO
							and the answer engines that are quietly replacing search.
						</p>
					</motion.div>

					<div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
						{blogs.map((b, i) => (
							<motion.article
								key={b.slug}
								initial={{ y: 26 }}
								whileInView={{ y: 0 }}
								viewport={{ once: true, amount: 0.2 }}
								transition={{ duration: 0.45, delay: (i % 3) * 0.07 }}
							>
								<Link
									href={`/blog/${b.slug}`}
									className="panel-surface clip-corner group flex h-full flex-col overflow-hidden transition-colors hover:border-neon-violet/55"
								>
									<div className="relative aspect-[16/10] w-full overflow-hidden">
										<Image
											src={b.image}
											alt=""
											fill
											sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
											className="object-cover transition-transform duration-500 group-hover:scale-105"
										/>
									</div>

									<div className="flex flex-1 flex-col p-5">
										<p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neon-violet/80">
											{b.date}
										</p>
										<h2 className="mt-1.5 font-display text-[15px] font-bold leading-snug text-white">
											{b.title}
										</h2>
										<p className="mt-2 flex-1 text-[13px] leading-relaxed text-white/55">
											{b.description}
										</p>
										<div className="mt-4 flex flex-wrap gap-1.5">
											{b.tags.map((t) => (
												<span
													key={t.name}
													className="border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/60"
												>
													{t.name}
												</span>
											))}
										</div>
									</div>
								</Link>
							</motion.article>
						))}
					</div>
				</div>
			</main>

			<SiteFooter />
		</div>
	);
}
