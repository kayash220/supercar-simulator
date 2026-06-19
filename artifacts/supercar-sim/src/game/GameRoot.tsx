import { Lighting, SceneFog } from "./world/Lighting";
import { TestTrack } from "./world/TestTrack";
import { Environment } from "./world/Environment";
import { CarModel } from "./vehicles/CarModel";
import { CinematicCamera } from "./CinematicCamera";

/**
 * The full 3D game world: background, fog, lighting, the test track, the neon
 * skyline, the placeholder car, and the cinematic camera. This is the single
 * source of truth for everything rendered inside the <Canvas>.
 */
export function GameRoot({ carColor }: { carColor?: string }) {
  return (
    <>
      <color attach="background" args={["#23123d"]} />
      <SceneFog />

      <Lighting />
      <CinematicCamera />

      <TestTrack />
      <Environment />
      <CarModel color={carColor} position={[0, 0, 6]} />
    </>
  );
}
