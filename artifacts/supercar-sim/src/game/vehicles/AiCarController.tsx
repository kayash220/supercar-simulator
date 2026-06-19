import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CarModel } from "./CarModel";
import { useRaceStore } from "../race/raceStore";
import {
  samplePath,
  type PathSample,
  TRACK_LENGTH,
  START_ALONG,
  TOTAL_LAPS,
} from "../track/trackData";
import {
  registerRacer,
  removeRacer,
  updateRacer,
  markFinished,
} from "../race/racers";

export interface AiConfig {
  id: string;
  label: string;
  color: string;
  baseSpeed: number; // m/s cruising pace on straights
  lane: number; // lateral offset from centerline (m), within the track
  startOffset: number; // arc-length stagger behind the line (negative = back of grid)
}

// Distance every racer must cover (from the grid) to take the chequered flag.
// START_ALONG ≈ TRACK_LENGTH − backoff, so this resolves to "cross the line,
// then complete TOTAL_LAPS full laps" — matching the player's gate-based finish.
const FINISH_PROGRESS = (TOTAL_LAPS + 1) * TRACK_LENGTH;

const newSample = (): PathSample => ({ x: 0, z: 0, tx: 0, tz: 0, nx: 0, nz: 0 });

function angleDelta(a: number, b: number): number {
  let d = a - b;
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d < -Math.PI) d += 2 * Math.PI;
  return Math.abs(d);
}

/**
 * One AI opponent. It follows the centerline by advancing an arc-length cursor
 * each frame (no real physics) at a per-car pace, easing off in corners so the
 * laps look believable. It reports its progress + position to the racer registry
 * for the position indicator and minimap, and flags itself finished after the
 * required distance.
 */
export function AiCarController({ config }: { config: AiConfig }) {
  const group = useRef<THREE.Group>(null);
  const s = useRef(START_ALONG + config.startOffset);
  const finished = useRef(false);
  const lastRaceId = useRef(useRaceStore.getState().raceId);
  const cur = useRef<PathSample>(newSample());
  const ahead = useRef<PathSample>(newSample());

  const place = (arc: number) => {
    const c = samplePath(arc, cur.current);
    const x = c.x + c.nx * config.lane;
    const z = c.z + c.nz * config.lane;
    if (group.current) {
      group.current.position.x = x;
      group.current.position.z = z;
      group.current.rotation.y = Math.atan2(c.tx, c.tz);
    }
    updateRacer(config.id, arc, x, z);
  };

  useEffect(() => {
    registerRacer({
      id: config.id,
      label: config.label,
      color: config.color,
      isPlayer: false,
    });
    place(s.current);
    return () => removeRacer(config.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.id]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 1 / 30);
    const race = useRaceStore.getState();

    // Restart: send the car back to its grid slot.
    if (race.raceId !== lastRaceId.current) {
      lastRaceId.current = race.raceId;
      s.current = START_ALONG + config.startOffset;
      finished.current = false;
      place(s.current);
      return;
    }

    if (race.phase !== "racing" || finished.current) return;

    // Slow down for upcoming corners (compare heading now vs ~10m ahead).
    const c = samplePath(s.current, cur.current);
    const a = samplePath(s.current + 10, ahead.current);
    const turn = angleDelta(Math.atan2(c.tx, c.tz), Math.atan2(a.tx, a.tz));
    const cornerFactor = 1 - Math.min(turn / 0.6, 0.45);
    // Gentle pace wobble so opponents trade places instead of holding a line.
    const wobble = 1 + 0.08 * Math.sin(s.current * 0.04 + config.startOffset);

    s.current += config.baseSpeed * cornerFactor * wobble * dt;

    if (s.current >= FINISH_PROGRESS) {
      s.current = FINISH_PROGRESS;
      finished.current = true;
      markFinished(config.id);
    }

    place(s.current);
  });

  return (
    <group ref={group}>
      <CarModel color={config.color} />
    </group>
  );
}
