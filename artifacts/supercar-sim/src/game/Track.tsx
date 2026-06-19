import { useMemo } from "react";
import * as THREE from "three";

const ROAD_LENGTH = 240;
const ROAD_WIDTH = 16;

/**
 * A straight cinematic test track:
 * - Large ground plane
 * - Asphalt road surface with center dashes + lane edges
 * - Neon barriers on both sides
 * - A start/finish grid area
 */
export function Track() {
  return (
    <group>
      <Ground />
      <Road />
      <StartArea />
      <Barriers />
    </group>
  );
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
      <planeGeometry args={[600, 600]} />
      <meshStandardMaterial color={"#0b0b16"} roughness={1} metalness={0} />
    </mesh>
  );
}

function Road() {
  // Center dashed line segments
  const dashes = useMemo(() => {
    const items: number[] = [];
    for (let z = -ROAD_LENGTH / 2 + 4; z < ROAD_LENGTH / 2; z += 8) {
      items.push(z);
    }
    return items;
  }, []);

  return (
    <group>
      {/* Asphalt */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[ROAD_WIDTH, ROAD_LENGTH]} />
        <meshStandardMaterial color={"#15151c"} roughness={0.85} metalness={0.1} />
      </mesh>

      {/* Lane edge glow lines */}
      <EdgeLine x={-ROAD_WIDTH / 2 + 0.4} color="#00e5ff" />
      <EdgeLine x={ROAD_WIDTH / 2 - 0.4} color="#a855f7" />

      {/* Center dashes */}
      {dashes.map((z, i) => (
        <mesh
          key={i}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0.01, z]}
        >
          <planeGeometry args={[0.3, 3]} />
          <meshStandardMaterial
            color={"#e8e8f0"}
            emissive={"#888899"}
            emissiveIntensity={0.4}
            roughness={0.6}
          />
        </mesh>
      ))}
    </group>
  );
}

function EdgeLine({ x, color }: { x: number; color: string }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.01, 0]}>
      <planeGeometry args={[0.25, ROAD_LENGTH]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={2.5}
        toneMapped={false}
      />
    </mesh>
  );
}

function StartArea() {
  // Checkered start/finish line near the car
  const tiles = useMemo(() => {
    const items: { x: number; z: number; light: boolean }[] = [];
    const cols = 8;
    const rows = 2;
    const tile = ROAD_WIDTH / cols;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        items.push({
          x: -ROAD_WIDTH / 2 + tile / 2 + c * tile,
          z: 14 + r * tile,
          light: (r + c) % 2 === 0,
        });
      }
    }
    return { items, tile };
  }, []);

  return (
    <group>
      {tiles.items.map((t, i) => (
        <mesh
          key={i}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[t.x, 0.012, t.z]}
        >
          <planeGeometry args={[tiles.tile, tiles.tile]} />
          <meshStandardMaterial color={t.light ? "#f0f0f5" : "#101018"} roughness={0.7} />
        </mesh>
      ))}

      {/* Start gantry */}
      <group position={[0, 0, 18]}>
        <mesh position={[-ROAD_WIDTH / 2, 4, 0]} castShadow>
          <boxGeometry args={[0.6, 8, 0.6]} />
          <meshStandardMaterial color={"#1a1a24"} metalness={0.6} roughness={0.4} />
        </mesh>
        <mesh position={[ROAD_WIDTH / 2, 4, 0]} castShadow>
          <boxGeometry args={[0.6, 8, 0.6]} />
          <meshStandardMaterial color={"#1a1a24"} metalness={0.6} roughness={0.4} />
        </mesh>
        <mesh position={[0, 8, 0]} castShadow>
          <boxGeometry args={[ROAD_WIDTH + 1.2, 1.2, 0.8]} />
          <meshStandardMaterial color={"#0d0d14"} metalness={0.6} roughness={0.4} />
        </mesh>
        {/* Glowing start strip */}
        <mesh position={[0, 8, 0.45]}>
          <planeGeometry args={[ROAD_WIDTH + 1, 0.6]} />
          <meshStandardMaterial color={"#00e5ff"} emissive={"#00e5ff"} emissiveIntensity={3} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

function Barriers() {
  const segments = useMemo(() => {
    const items: number[] = [];
    for (let z = -ROAD_LENGTH / 2; z < ROAD_LENGTH / 2; z += 12) {
      items.push(z);
    }
    return items;
  }, []);

  const offset = ROAD_WIDTH / 2 + 1.2;

  return (
    <group>
      {segments.map((z, i) => (
        <group key={i}>
          <Barrier position={[-offset, 0, z]} color="#00e5ff" />
          <Barrier position={[offset, 0, z]} color="#a855f7" />
        </group>
      ))}
    </group>
  );
}

function Barrier({ position, color }: { position: [number, number, number]; color: string }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.6, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.5, 1.2, 11.5]} />
        <meshStandardMaterial color={"#14141c"} metalness={0.4} roughness={0.6} />
      </mesh>
      {/* Neon strip */}
      <mesh position={[0, 1.05, 0]}>
        <boxGeometry args={[0.55, 0.12, 11.6]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2.5} toneMapped={false} />
      </mesh>
    </group>
  );
}

export { ROAD_LENGTH, ROAD_WIDTH };
