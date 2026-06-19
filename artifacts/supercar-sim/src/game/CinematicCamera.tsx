import { useThree, useFrame } from "@react-three/fiber";

/**
 * Near-static cinematic chase camera positioned behind the car, looking straight
 * down the long road so the track, barriers, skyline and car are always framed.
 * Gentle sway only — no user control, no physics. Replaced by a real chase cam
 * once the vehicle controller lands in Milestone 3.
 */
export function CinematicCamera() {
  const { camera } = useThree();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    // Behind the car (car sits at z = 6), slightly elevated.
    camera.position.x = Math.sin(t * 0.18) * 2.4;
    camera.position.y = 6.5 + Math.sin(t * 0.3) * 0.4;
    camera.position.z = 20;
    // Look forward, down the road (-z direction).
    camera.lookAt(0, 1.2, -30);
  });

  return null;
}
