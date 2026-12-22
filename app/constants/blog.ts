export type BlogPost = {
	slug: string;
	title: string;
	description: string;
	date: string;
	image: string;
	tags: { name: string; color: string }[];
};

/**
 * Single source of truth for the blog index, the /blog route and the
 * ARCHIVE district in the Dev Quest world.
 */
export const blogs: BlogPost[] = [
	{
		slug: "animation-securityflaw",
		title: "Front-End Animation Security: The Hidden Timing Leak",
		description:
			"Motion design makes interfaces feel alive — but careless implementation can expose user behavior, states, and sensitive UI logic.",
		date: "March 2026",
		image: "/blog/securityflaw.png",
		tags: [
			{ name: "security", color: "text-red-400" },
			{ name: "frontend", color: "text-blue-400" },
		],
	},
	{
		slug: "frontend-roadmap",
		title: "Frontend Developer Roadmap 2026",
		description:
			"A practical roadmap to become a modern frontend developer using React, Next.js and modern tools.",
		date: "February 2026",
		image: "/blog/frontend.png",
		tags: [
			{ name: "career", color: "text-green-400" },
			{ name: "react", color: "text-blue-400" },
		],
	},
	{
		slug: "seo-aeo",
		title: "SEO & AEO for Developers",
		description:
			"How developers can build SEO-friendly websites that rank in search engines and AI answer engines.",
		date: "January 2026",
		image: "/blog/seo.png",
		tags: [
			{ name: "seo", color: "text-yellow-400" },
			{ name: "aeo", color: "text-purple-400" },
		],
	},
];
