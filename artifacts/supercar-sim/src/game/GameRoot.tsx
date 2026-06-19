import { useRef } from "react";
import { Lighting, SceneFog } from "./world/Lighting";
import { RaceTrack } from "./track/RaceTrack";
import { Environment } from "./world/Environment";
import { CarController } from "./vehicles/CarController";
import { AiField } from "./vehicles/AiField";
import { ChaseCamera } from "./camera/ChaseCamera";
import { createVehicleState, type VehicleState } from "./vehicles/vehiclePhysics";

/**
 * The full 3D game world: background, fog, lighting, the race circuit, the neon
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

      <RaceTrack />
      <Environment />
      <CarController vehicle={vehicle} color={carColor} />
      <AiField playerColor={carColor ?? "#00e5ff"} />
    </>
  );
}
