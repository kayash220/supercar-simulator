import { useEffect, useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CarModel } from "./CarModel";
import { useDrivingControls } from "../core/input";
import { useTelemetry } from "../core/telemetry";
import { stepVehicle, resetVehicle, type VehicleState } from "./vehiclePhysics";
import { constrainToTrack, projectProgress, TRACK_LENGTH } from "../track/trackData";
import { useRaceStore } from "../race/raceStore";
import {
  createGateTracker,
  resyncTracker,
  updateGateTracker,
} from "../race/raceProgress";
import {
  registerRacer,
  removeRacer,
  updateRacer,
  markFinished,
  rankOf,
  racerCount,
} from "../race/racers";

interface CarControllerProps {
  vehicle: MutableRefObject<VehicleState>;
  color?: string;
}

// Player odometer: turns the projected arc-length (which wraps 0..TRACK_LENGTH)
// into a monotonic "distance around the circuit" comparable with the AI.
interface Odometer {
  init: boolean;
  wraps: number;
  lastAlong: number;
}

/**
 * Drives the shared vehicle state from keyboard input each frame, applies track
 * collision, and reports checkpoint/lap progress to the race store. The car only
 * responds to input during the racing phase; during countdown/finish it is held
 * still. Also pushes throttled telemetry to the HUD and adds visual body-roll.
 */
export function CarController({ vehicle, color }: CarControllerProps) {
  const group = useRef<THREE.Group>(null);
  const input = useDrivingControls();
  const setTelemetry = useTelemetry((s) => s.set);
  const hudAccum = useRef(0);

  const tracker = useRef(createGateTracker());
  const lastRaceId = useRef(useRaceStore.getState().raceId);
  const lastResetCount = useRef(vehicle.current.resetCount);
  const odo = useRef<Odometer>({ init: false, wraps: 0, lastAlong: 0 });

  const playerColor = color ?? "#00e5ff";

  // Register the player in the shared field so the position indicator + minimap
  // can rank and plot it alongside the AI.
  useEffect(() => {
    registerRacer({ id: "player", label: "You", color: playerColor, isPlayer: true });
    return () => removeRacer("player");
  }, [playerColor]);

  // Monotonic progress around the loop. Re-seeded on (re)starts and R-resets,
  // carrying the completed-lap count so a teleport to the line doesn't lose it.
  const readProgress = (lap: number, reseed: boolean): number => {
    const along = projectProgress(vehicle.current.posX, vehicle.current.posZ);
    const o = odo.current;
    if (reseed || !o.init) {
      o.init = true;
      o.wraps = lap - 1;
      o.lastAlong = along;
    } else {
      const d = along - o.lastAlong;
      if (d < -TRACK_LENGTH / 2) o.wraps += 1; // crossed the line going forward
      else if (d > TRACK_LENGTH / 2) o.wraps -= 1; // crossed it going backward
      o.lastAlong = along;
    }
    return o.wraps * TRACK_LENGTH + along;
  };

  useFrame((_, delta) => {
    const dt = Math.min(delta, 1 / 30); // guard against tab-stall spikes
    const v = vehicle.current;
    const race = useRaceStore.getState();

    // A restart bumps raceId: send the car back to the line and re-arm gate 1.
    if (race.raceId !== lastRaceId.current) {
      lastRaceId.current = race.raceId;
      resetVehicle(v);
      tracker.current.nextGate = 1;
      resyncTracker(tracker.current, v.posX, v.posZ);
      lastResetCount.current = v.resetCount;
      readProgress(1, true); // reseed odometer at the grid
    }

    if (race.phase === "racing") {
      stepVehicle(v, input.current, dt);
      constrainToTrack(v);

      // A manual reset (R) teleports the car: resync so it can't false-trigger a gate.
      if (v.resetCount !== lastResetCount.current) {
        lastResetCount.current = v.resetCount;
        resyncTracker(tracker.current, v.posX, v.posZ);
        readProgress(race.lap, true); // reseed, preserving completed laps
      }

      const event = updateGateTracker(tracker.current, v.posX, v.posZ);
      if (event === "checkpoint") race.passCheckpoint();
      else if (event === "lap") {
        race.completeLap();
        // If that was the final lap, lock in the finishing position.
        if (useRaceStore.getState().phase === "finished") {
          markFinished("player");
          useRaceStore.getState().setFinalPosition(rankOf("player"), racerCount());
        }
      }

      updateRacer("player", readProgress(race.lap, false), v.posX, v.posZ);
    } else {
      // Frozen during countdown / after finishing.
      v.velX = 0;
      v.velZ = 0;
      v.speed = 0;
      v.boosting = false;
      v.drifting = false;
      input.current.reset = false;
      // Keep the minimap/position blip in sync at the grid and after finishing.
      updateRacer("player", readProgress(race.lap, false), v.posX, v.posZ);
    }

    if (group.current) {
      group.current.position.x = v.posX;
      group.current.position.z = v.posZ;
      group.current.rotation.y = v.heading;
      // Visual lean: roll out of corners.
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
