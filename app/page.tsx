import { JourneyProvider } from "./city/journey";
import WalkExperience from "./components/walk/WalkExperience";
import { GameProvider } from "./game/GameProvider";

/**
 * The Walk.
 *
 * One scroll drives a camera through a neon city; each section of the
 * portfolio is a place the camera arrives at. The 3D layer is decorative and
 * mounts client-side only — every word below it is ordinary server-rendered
 * DOM, so the site reads identically without WebGL.
 */
export default function Home() {
	return (
		<GameProvider>
			<JourneyProvider>
				<WalkExperience />
			</JourneyProvider>
		</GameProvider>
	);
}
