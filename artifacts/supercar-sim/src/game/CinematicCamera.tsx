import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Slow cinematic camera that gently orbits and sways around the car/start area.
 * Pure visual motion — no user control, no physics. Replaced by a chase cam
 * once the vehicle controller lands in Milestone 3.
 */
export function CinematicCamera() {
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3(0, 1, 6));

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const radius = 16;
    const angle = t * 0.08; // slow orbit

    camera.position.x = Math.sin(angle) * radius;
    camera.position.z = 18 + Math.cos(angle) * radius;
    camera.position.y = 5 + Math.sin(t * 0.25) * 1.2; // gentle vertical sway

    camera.lookAt(target.current);
  });

  return null;
}
