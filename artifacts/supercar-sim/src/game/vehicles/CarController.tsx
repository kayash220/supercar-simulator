import { useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CarModel } from "./CarModel";
import { useDrivingControls } from "../core/input";
import { useTelemetry } from "../core/telemetry";
import { stepVehicle, type VehicleState } from "./vehiclePhysics";

interface CarControllerProps {
  vehicle: MutableRefObject<VehicleState>;
  color?: string;
}

/**
 * Drives the shared vehicle state from keyboard input each frame and applies it
 * to the car's transform. Also pushes throttled telemetry to the HUD store and
 * adds a little visual body-roll / lean for feel.
 */
export function CarController({ vehicle, color }: CarControllerProps) {
  const group = useRef<THREE.Group>(null);
  const input = useDrivingControls();
  const setTelemetry = useTelemetry((s) => s.set);
  const hudAccum = useRef(0);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 1 / 30); // guard against tab-stall spikes
    const v = vehicle.current;
    stepVehicle(v, input.current, dt);

    if (group.current) {
      group.current.position.x = v.posX;
      group.current.position.z = v.posZ;
      group.current.rotation.y = v.heading;
      // Visual lean: roll out of corners + pitch under accel/brake.
      group.current.rotation.z = THREE.MathUtils.lerp(
        group.current.rotation.z,
        -v.steer * 0.12,
        0.15,
      );
    }

    hudAccum.current += dt;
    if (hudAccum.current >= 0.07) {
      hudAccum.current = 0;
      setTelemetry({
        speed: Math.abs(v.speed),
        nitro: v.nitro,
        boosting: v.boosting,
        drifting: v.drifting,
      });
    }
  });

  return (
    <group ref={group}>
      <CarModel color={color} />
    </group>
  );
}
