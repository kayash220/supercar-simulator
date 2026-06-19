import { useRef, type MutableRefObject } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { type VehicleState, MAX_SPEED } from "../vehicles/vehiclePhysics";
import { START_X, START_Z, START_HEADING } from "../track/trackData";

interface ChaseCameraProps {
  vehicle: MutableRefObject<VehicleState>;
}

const BASE_DISTANCE = 11;
const HEIGHT = 5;
const LOOK_AHEAD = 8;

/**
 * Smooth chase camera that trails behind the car, pulls back slightly with
 * speed, and looks just ahead of it. Uses reusable temp vectors to stay
 * allocation-free in the frame loop.
 */
export function ChaseCamera({ vehicle }: ChaseCameraProps) {
  const { camera } = useThree();

  const camPos = useRef(
    new THREE.Vector3(
      START_X - Math.sin(START_HEADING) * BASE_DISTANCE,
      HEIGHT,
      START_Z - Math.cos(START_HEADING) * BASE_DISTANCE,
    ),
  );
  const lookAt = useRef(new THREE.Vector3(START_X, 1.2, START_Z));
  const desiredPos = useRef(new THREE.Vector3());
  const desiredLook = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    const v = vehicle.current;
    const fwdX = Math.sin(v.heading);
    const fwdZ = Math.cos(v.heading);
    const speedRatio = Math.min(Math.abs(v.speed) / MAX_SPEED, 1);
    const dist = BASE_DISTANCE + speedRatio * 3;

    desiredPos.current.set(
      v.posX - fwdX * dist,
      HEIGHT + speedRatio * 0.6,
      v.posZ - fwdZ * dist,
    );
    desiredLook.current.set(v.posX + fwdX * LOOK_AHEAD, 1.2, v.posZ + fwdZ * LOOK_AHEAD);

    // Frame-rate independent smoothing.
    const posLerp = 1 - Math.pow(0.0001, delta);
    const lookLerp = 1 - Math.pow(0.00001, delta);
    camPos.current.lerp(desiredPos.current, Math.min(posLerp, 1));
    lookAt.current.lerp(desiredLook.current, Math.min(lookLerp, 1));

    camera.position.copy(camPos.current);
    camera.lookAt(lookAt.current);
  });

  return null;
}
