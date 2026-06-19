import { useMemo } from "react";
import { TRACK_EX, TRACK_EZ, HALF_WIDTH } from "../track/trackData";

const NEON = ["#00e5ff", "#a855f7", "#ff2d55", "#ffd700"];

// Tiny deterministic PRNG so the skyline is stable across renders.
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Building {
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  color: string;
}

/**
 * Decorative neon skyline framing the circuit: a dense cluster of towers in the
 * infield (the loop's interior) plus scattered high-rises ringing the outside.
 * Buildings are dark with emissive neon accent bands — cheap and cinematic, and
 * positioned to stay clear of the asphalt.
 */
export function Environment() {
  const buildings = useMemo<Building[]>(() => {
    const rand = mulberry32(1337);
    const items: Building[] = [];

    const makeBuilding = (x: number, z: number, maxH: number): Building => ({
      x,
      z,
      w: 5 + rand() * 7,
      d: 5 + rand() * 7,
      h: 12 + rand() * maxH,
      color: NEON[Math.floor(rand() * NEON.length)],
    });

    // Infield cluster — safely inside the loop's inner edge.
    const infX = TRACK_EX - HALF_WIDTH - 14;
    const infZ = TRACK_EZ - HALF_WIDTH - 14;
    for (let i = 0; i < 26; i++) {
      const x = (rand() * 2 - 1) * infX;
      const z = (rand() * 2 - 1) * infZ;
      items.push(makeBuilding(x, z, 46));
    }

    // Outer ring — beyond the outer barrier on all four sides.
    const outX = TRACK_EX + HALF_WIDTH + 12;
    const outZ = TRACK_EZ + HALF_WIDTH + 12;
    for (let side = 0; side < 4; side++) {
      for (let i = 0; i < 16; i++) {
        const along = rand() * 2 - 1;
        const depth = rand() * 60;
        let x: number;
        let z: number;
        if (side === 0) {
          x = outX + depth;
          z = along * (outZ + 40);
        } else if (side === 1) {
          x = -(outX + depth);
          z = along * (outZ + 40);
        } else if (side === 2) {
          x = along * (outX + 40);
          z = outZ + depth;
        } else {
          x = along * (outX + 40);
          z = -(outZ + depth);
        }
        items.push(makeBuilding(x, z, 56));
      }
    }

    return items;
  }, []);

  return (
    <group>
      {buildings.map((b, i) => (
        <group key={i} position={[b.x, b.h / 2, b.z]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[b.w, b.h, b.d]} />
            <meshStandardMaterial color={"#0c0c16"} metalness={0.5} roughness={0.5} />
          </mesh>
          {/* Neon accent band near the top */}
          <mesh position={[0, b.h / 2 - 1.5, b.d / 2 + 0.05]}>
            <planeGeometry args={[b.w * 0.7, 0.4]} />
            <meshStandardMaterial color={b.color} emissive={b.color} emissiveIntensity={2} toneMapped={false} />
          </mesh>
          {/* Vertical accent edge */}
          <mesh position={[b.w / 2 + 0.02, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <planeGeometry args={[b.d * 0.9, 0.25]} />
            <meshStandardMaterial color={b.color} emissive={b.color} emissiveIntensity={1.4} toneMapped={false} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
