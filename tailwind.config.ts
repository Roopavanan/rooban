import type { Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";

const config: Config = {
	content: [
		"./pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./components/**/*.{js,ts,jsx,tsx,mdx}",
		"./app/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		extend: {
			fontFamily: {
				sans: ["var(--font-sans)", ...fontFamily.sans],
				display: ["var(--font-display)", ...fontFamily.sans],
				mono: ["var(--font-mono)", ...fontFamily.mono],
			},
			colors: {
				/* legacy tokens — still used by the case-study and blog routes */
				primary: "#050816",
				secondary: "#aaa6c3",
				tertiary: "#151030",
				"black-100": "#100d25",
				"black-200": "#090325",
				"white-100": "#f3f3f3",

				/* neon cyber-arcade system */
				void: {
					900: "#04050d",
					800: "#070a18",
					700: "#0b1022",
					600: "#111733",
					500: "#1a2246",
				},
				neon: {
					cyan: "#22e4ff",
					magenta: "#ff3ec8",
					amber: "#ffc23d",
					lime: "#7dff9b",
					violet: "#a97bff",
				},
			},
			boxShadow: {
				card: "0px 35px 120px -15px #211e35",
				neon: "0 0 12px rgba(34,228,255,0.45), 0 0 40px rgba(34,228,255,0.15)",
				"neon-magenta":
					"0 0 12px rgba(255,62,200,0.45), 0 0 40px rgba(255,62,200,0.15)",
				panel: "0 24px 80px -20px rgba(0,0,0,0.9)",
			},
			screens: {
				xs: "450px",
			},
			backgroundImage: {
				"hero-pattern": "url('/hero-bg.png')",
			},
			keyframes: {
				pulseGlow: {
					"0%, 100%": { opacity: "0.55", transform: "scale(1)" },
					"50%": { opacity: "1", transform: "scale(1.08)" },
				},
				floaty: {
					"0%, 100%": { transform: "translateY(0px)" },
					"50%": { transform: "translateY(-8px)" },
				},
				scan: {
					"0%": { transform: "translateY(-100%)" },
					"100%": { transform: "translateY(100%)" },
				},
				flicker: {
					"0%, 19%, 21%, 55%, 57%, 100%": { opacity: "1" },
					"20%, 56%": { opacity: "0.45" },
				},
				sweep: {
					"0%": { transform: "rotate(0deg)" },
					"100%": { transform: "rotate(360deg)" },
				},
			},
			animation: {
				pulseGlow: "pulseGlow 2.4s ease-in-out infinite",
				floaty: "floaty 4s ease-in-out infinite",
				scan: "scan 6s linear infinite",
				flicker: "flicker 4s linear infinite",
				sweep: "sweep 4s linear infinite",
			},
		},
	},
	plugins: [],
};
export default config;
