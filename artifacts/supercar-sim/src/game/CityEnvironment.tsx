import { useMemo } from "react";
import { ROAD_LENGTH, ROAD_WIDTH } from "./Track";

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
 * Decorative skyline flanking both sides of the road, receding into the fog.
 * Buildings are dark with a single emissive neon accent band — cheap and cinematic.
 */
export function CityEnvironment() {
  const buildings = useMemo<Building[]>(() => {
    const rand = mulberry32(1337);
    const items: Building[] = [];
    const sideBase = ROAD_WIDTH / 2 + 8;

    for (let side = -1; side <= 1; side += 2) {
      for (let row = 0; row < 3; row++) {
        for (let z = -ROAD_LENGTH / 2; z < ROAD_LENGTH / 2; z += 14 + rand() * 6) {
          const depth = sideBase + row * 16 + rand() * 6;
          const w = 5 + rand() * 7;
          const d = 5 + rand() * 7;
          const h = 10 + rand() * 48 + row * 6;
          items.push({
            x: side * depth + (rand() - 0.5) * 4,
            z: z + (rand() - 0.5) * 6,
            w,
            d,
            h,
            color: NEON[Math.floor(rand() * NEON.length)],
          });
        }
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
            <meshStandardMaterial
              color={"#0c0c16"}
              metalness={0.5}
              roughness={0.5}
            />
          </mesh>
          {/* Neon accent band near the top */}
          <mesh position={[0, b.h / 2 - 1.5, b.d / 2 + 0.05]}>
            <planeGeometry args={[b.w * 0.7, 0.4]} />
            <meshStandardMaterial
              color={b.color}
              emissive={b.color}
              emissiveIntensity={2}
              toneMapped={false}
            />
          </mesh>
          {/* Vertical accent edge */}
          <mesh position={[b.w / 2 + 0.02, 0, 0]}>
            <planeGeometry args={[b.d * 0.9, 0.25]} />
            <meshStandardMaterial
              color={b.color}
              emissive={b.color}
              emissiveIntensity={1.4}
              toneMapped={false}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
