/**
 * Tiny WebAudio blip engine. No audio assets, no network cost.
 * Everything is synthesised on demand and is muted until the visitor opts in.
 */

type Cue = "move" | "hover" | "open" | "close" | "unlock" | "levelup" | "deny";

let ctx: AudioContext | null = null;
let muted = true;

function context(): AudioContext | null {
	if (typeof window === "undefined") return null;
	if (!ctx) {
		const Ctor =
			window.AudioContext ||
			(window as unknown as { webkitAudioContext?: typeof AudioContext })
				.webkitAudioContext;
		if (!Ctor) return null;
		ctx = new Ctor();
	}
	if (ctx.state === "suspended") void ctx.resume();
	return ctx;
}

export function setMuted(next: boolean) {
	muted = next;
	if (!next) context();
}

export function isMuted() {
	return muted;
}

function tone(
	freq: number,
	duration: number,
	type: OscillatorType,
	gain: number,
	delay = 0,
	slideTo?: number,
) {
	const ac = context();
	if (!ac) return;
	const start = ac.currentTime + delay;
	const osc = ac.createOscillator();
	const amp = ac.createGain();
	osc.type = type;
	osc.frequency.setValueAtTime(freq, start);
	if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + duration);
	amp.gain.setValueAtTime(0.0001, start);
	amp.gain.exponentialRampToValueAtTime(gain, start + 0.012);
	amp.gain.exponentialRampToValueAtTime(0.0001, start + duration);
	osc.connect(amp).connect(ac.destination);
	osc.start(start);
	osc.stop(start + duration + 0.02);
}

export function play(cue: Cue) {
	if (muted) return;
	switch (cue) {
		case "hover":
			tone(880, 0.05, "square", 0.02);
			break;
		case "move":
			tone(320, 0.05, "triangle", 0.015);
			break;
		case "open":
			tone(420, 0.12, "sawtooth", 0.035, 0, 780);
			break;
		case "close":
			tone(600, 0.1, "sawtooth", 0.03, 0, 300);
			break;
		case "unlock":
			tone(660, 0.09, "square", 0.04);
			tone(990, 0.12, "square", 0.035, 0.08);
			break;
		case "levelup":
			tone(523, 0.12, "square", 0.045);
			tone(659, 0.12, "square", 0.045, 0.1);
			tone(784, 0.14, "square", 0.05, 0.2);
			tone(1047, 0.24, "square", 0.05, 0.32);
			break;
		case "deny":
			tone(180, 0.14, "sawtooth", 0.03, 0, 90);
			break;
	}
}
