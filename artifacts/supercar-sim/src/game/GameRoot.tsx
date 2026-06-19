import { useRef } from "react";
import { Lighting, SceneFog } from "./world/Lighting";
import { TestTrack } from "./world/TestTrack";
import { Environment } from "./world/Environment";
import { CarController } from "./vehicles/CarController";
import { ChaseCamera } from "./camera/ChaseCamera";
import { createVehicleState, type VehicleState } from "./vehicles/vehiclePhysics";

/**
 * The full 3D game world: background, fog, lighting, the test track, the neon
 * skyline, the driveable car, and the chase camera. The shared vehicle state is
 * created here and handed to both the controller (writes) and camera (reads).
 */
export function GameRoot({ carColor }: { carColor?: string }) {
  const vehicle = useRef<VehicleState>(createVehicleState());

  return (
    <>
      <color attach="background" args={["#23123d"]} />
      <SceneFog />

      <Lighting />
      <ChaseCamera vehicle={vehicle} />

      <TestTrack />
      <Environment />
      <CarController vehicle={vehicle} color={carColor} />
    </>
  );
}
