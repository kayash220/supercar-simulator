import { Lighting, SceneFog } from "./Lighting";
import { Track } from "./Track";
import { CityEnvironment } from "./CityEnvironment";
import { Car } from "./Car";
import { CinematicCamera } from "./CinematicCamera";

/**
 * The full 3D game world: lighting, fog, track, skyline, the placeholder car,
 * and the cinematic camera. This is the single source of truth for everything
 * rendered inside the <Canvas>.
 */
export function GameRoot({ carColor }: { carColor?: string }) {
  return (
    <>
      <SceneFog />
      <color attach="background" args={["#1a0f2e"]} />

      <Lighting />
      <CinematicCamera />

      <Track />
      <CityEnvironment />
      <Car color={carColor} position={[0, 0, 6]} />
    </>
  );
}
