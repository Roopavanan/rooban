/**
 * The stops on the route, as content metadata. Where each stop physically
 * sits in the city lives in route.ts.
 */

export type StopId =
	| "skyline"
	| "origin"
	| "campaign"
	| "arsenal"
	| "missions"
	| "archive"
	| "signal";

export type Stop = {
	id: StopId;
	/** anchor id on the scrolling overlay section */
	anchor: string;
	name: string;
	tag: string;
	accent: string;
	/** which side of the street the content panel sits on */
	side: "left" | "right";
	xp: number;
};

export const stops: Stop[] = [
	{
		id: "skyline",
		anchor: "top",
		name: "THE APPROACH",
		tag: "00",
		accent: "#22e4ff",
		side: "left",
		xp: 10,
	},
	{
		id: "origin",
		anchor: "about",
		name: "ORIGIN PLAZA",
		tag: "01",
		accent: "#22e4ff",
		side: "left",
		xp: 40,
	},
	{
		id: "campaign",
		anchor: "work",
		name: "CAMPAIGN AVENUE",
		tag: "02",
		accent: "#ffc23d",
		side: "right",
		xp: 50,
	},
	{
		id: "arsenal",
		anchor: "tech",
		name: "THE ARSENAL",
		tag: "03",
		accent: "#7dff9b",
		side: "left",
		xp: 50,
	},
	{
		id: "missions",
		anchor: "project",
		name: "MISSION DISTRICT",
		tag: "04",
		accent: "#ff3ec8",
		side: "right",
		xp: 80,
	},
	{
		id: "archive",
		anchor: "archive",
		name: "THE ARCHIVE",
		tag: "05",
		accent: "#a97bff",
		side: "left",
		xp: 40,
	},
	{
		id: "signal",
		anchor: "contact",
		name: "SIGNAL TOWER",
		tag: "06",
		accent: "#ff3ec8",
		side: "right",
		xp: 90,
	},
];

export const stopIndex = new Map(stops.map((s, i) => [s.id, i]));
