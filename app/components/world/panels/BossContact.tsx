"use client";

import { useState } from "react";
import { useGame } from "@/app/game/GameProvider";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Status = "idle" | "sending" | "sent" | "error";

/**
 * The Signal Tower encounter. Cosmetically a boss fight, functionally the
 * same POST to /api/contact the site has always used.
 */
const BossContact = () => {
	const { unlock, pushToast } = useGame();
	const [form, setForm] = useState({ name: "", email: "", message: "" });
	const [errors, setErrors] = useState({ name: "", email: "", message: "" });
	const [status, setStatus] = useState<Status>("idle");
	const [serverError, setServerError] = useState("");

	/* Boss HP drains as the visitor fills the form — pure feedback, no gating. */
	const filled =
		(form.name.trim() ? 1 : 0) +
		(EMAIL_REGEX.test(form.email) ? 1 : 0) +
		(form.message.trim().length > 8 ? 1 : 0);
	const hp = status === "sent" ? 0 : Math.round(100 - (filled / 3) * 100);

	const validate = () => {
		const next = { name: "", email: "", message: "" };
		if (!form.name.trim()) next.name = "Identify yourself.";
		if (!form.email.trim()) next.email = "A return channel is required.";
		else if (!EMAIL_REGEX.test(form.email)) next.email = "Malformed address.";
		if (!form.message.trim()) next.message = "Empty transmission.";
		setErrors(next);
		return !next.name && !next.email && !next.message;
	};

	const onChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
	) => {
		const { name, value } = e.target;
		setForm((f) => ({ ...f, [name]: value }));
		setErrors((p) => ({ ...p, [name]: "" }));
	};

	const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		if (!validate()) return;
		setStatus("sending");
		setServerError("");
		try {
			const res = await fetch("/api/contact", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(form),
			});
			if (res.ok) {
				setStatus("sent");
				setForm({ name: "", email: "", message: "" });
				unlock("signal-sent");
				pushToast({
					kind: "level",
					title: "SIGNAL SENT",
					sub: "Channel open — reply inbound",
					glyph: "✉",
				});
			} else {
				const data = await res.json().catch(() => ({}));
				setServerError(data.error || "Transmission rejected. Try again.");
				setStatus("error");
			}
		} catch {
			setServerError("Network unreachable. Try again shortly.");
			setStatus("error");
		}
	};

	if (status === "sent") {
		return (
			<div className="py-8 text-center">
				<p className="font-display text-[42px] font-black text-neon-lime glow-cyan">
					VICTORY
				</p>
				<p className="mt-2 font-mono text-[12px] uppercase tracking-[0.24em] text-white/50">
					Signal received
				</p>
				<p className="mx-auto mt-5 max-w-md text-[14px] leading-relaxed text-white/70">
					Your message reached the tower. Expect a reply at the address you gave.
					For anything urgent, mail{" "}
					<a
						href="mailto:roopavanan1009@gmail.com"
						className="text-neon-cyan underline underline-offset-4"
					>
						roopavanan1009@gmail.com
					</a>{" "}
					directly.
				</p>
				<button
					type="button"
					onClick={() => setStatus("idle")}
					className="mt-6 border border-neon-cyan/40 px-5 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-neon-cyan transition-colors hover:bg-neon-cyan hover:text-void-900"
				>
					Send another
				</button>
			</div>
		);
	}

	return (
		<div>
			{/* boss bar */}
			<div className="mb-6">
				<div className="mb-1.5 flex items-baseline justify-between">
					<span className="font-display text-[12px] tracking-[0.24em] text-neon-magenta">
						THE SILENCE
					</span>
					<span className="font-mono text-[10px] text-white/40">{hp}% HP</span>
				</div>
				<div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
					<div
						className="h-full rounded-full bg-gradient-to-r from-neon-magenta to-neon-amber transition-[width] duration-500"
						style={{ width: `${hp}%` }}
					/>
				</div>
				<p className="mt-2 font-mono text-[10px] text-white/35">
					Every field you complete lands a hit. Send to finish it.
				</p>
			</div>

			<form onSubmit={onSubmit} className="space-y-4" noValidate>
				<label className="block">
					<span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.22em] text-white/50">
						Callsign
					</span>
					<input
						name="name"
						value={form.name}
						onChange={onChange}
						placeholder="Your name"
						className="w-full border border-white/12 bg-void-900/70 px-4 py-3 text-[14px] text-white outline-none transition-colors placeholder:text-white/25 focus:border-neon-magenta/60"
					/>
					{errors.name && (
						<span className="mt-1 block font-mono text-[10px] text-neon-magenta">
							{errors.name}
						</span>
					)}
				</label>

				<label className="block">
					<span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.22em] text-white/50">
						Return channel
					</span>
					<input
						name="email"
						type="email"
						value={form.email}
						onChange={onChange}
						placeholder="you@company.com"
						className="w-full border border-white/12 bg-void-900/70 px-4 py-3 text-[14px] text-white outline-none transition-colors placeholder:text-white/25 focus:border-neon-magenta/60"
					/>
					{errors.email && (
						<span className="mt-1 block font-mono text-[10px] text-neon-magenta">
							{errors.email}
						</span>
					)}
				</label>

				<label className="block">
					<span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.22em] text-white/50">
						Transmission
					</span>
					<textarea
						name="message"
						rows={5}
						value={form.message}
						onChange={onChange}
						placeholder="What are you building?"
						className="w-full resize-none border border-white/12 bg-void-900/70 px-4 py-3 text-[14px] text-white outline-none transition-colors placeholder:text-white/25 focus:border-neon-magenta/60"
					/>
					{errors.message && (
						<span className="mt-1 block font-mono text-[10px] text-neon-magenta">
							{errors.message}
						</span>
					)}
				</label>

				{serverError && (
					<p className="border border-neon-magenta/40 bg-neon-magenta/10 px-3 py-2 font-mono text-[11px] text-neon-magenta">
						{serverError}
					</p>
				)}

				<button
					type="submit"
					disabled={status === "sending"}
					className="w-full bg-neon-magenta px-6 py-3.5 font-display text-[13px] font-bold tracking-[0.24em] text-void-900 transition-opacity hover:opacity-90 disabled:opacity-50"
				>
					{status === "sending" ? "TRANSMITTING…" : "SEND TRANSMISSION"}
				</button>
			</form>
		</div>
	);
};

export default BossContact;
