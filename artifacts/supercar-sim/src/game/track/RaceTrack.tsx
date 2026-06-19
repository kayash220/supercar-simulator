import { useMemo } from "react";
import * as THREE from "three";
import {
  CENTERLINE,
  POINT_NORMALS,
  GATES,
  HALF_WIDTH,
  TRACK_WIDTH,
  TOTAL_CHECKPOINTS,
  type Gate,
} from "./trackData";
import { useRaceStore } from "../race/raceStore";

const WALL_HEIGHT = 1.4;

/** Closed triangle-strip ribbon following the centerline (the asphalt). */
function buildRoadGeometry(): THREE.BufferGeometry {
  const n = CENTERLINE.length;
  const positions = new Float32Array(n * 2 * 3);
  for (let i = 0; i < n; i++) {
    const c = CENTERLINE[i];
    const nm = POINT_NORMALS[i];
    positions[i * 6 + 0] = c.x + nm.x * HALF_WIDTH;
    positions[i * 6 + 1] = 0;
    positions[i * 6 + 2] = c.z + nm.z * HALF_WIDTH;
    positions[i * 6 + 3] = c.x - nm.x * HALF_WIDTH;
    positions[i * 6 + 4] = 0;
    positions[i * 6 + 5] = c.z - nm.z * HALF_WIDTH;
  }
  const indices: number[] = [];
  for (let i = 0; i < n; i++) {
    const a = 2 * i;
    const b = 2 * i + 1;
    const c = 2 * ((i + 1) % n);
    const d = 2 * ((i + 1) % n) + 1;
    indices.push(a, b, c, b, d, c);
  }
  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

/** Tall neon wall ribbon along one edge (side = +1 / -1). */
function buildWallGeometry(side: number): THREE.BufferGeometry {
  const n = CENTERLINE.length;
  const positions = new Float32Array(n * 2 * 3);
  for (let i = 0; i < n; i++) {
    const c = CENTERLINE[i];
    const nm = POINT_NORMALS[i];
    const ex = c.x + nm.x * HALF_WIDTH * side;
    const ez = c.z + nm.z * HALF_WIDTH * side;
    positions[i * 6 + 0] = ex;
    positions[i * 6 + 1] = 0;
    positions[i * 6 + 2] = ez;
    positions[i * 6 + 3] = ex;
    positions[i * 6 + 4] = WALL_HEIGHT;
    positions[i * 6 + 5] = ez;
  }
  const indices: number[] = [];
  for (let i = 0; i < n; i++) {
    const a = 2 * i;
    const b = 2 * i + 1;
    const c = 2 * ((i + 1) % n);
    const d = 2 * ((i + 1) % n) + 1;
    indices.push(a, c, b, b, c, d);
  }
  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

function StartFinishLine({ gate }: { gate: Gate }) {
  const yaw = Math.atan2(gate.tx, gate.tz);
  const cols = 8;
  const tile = TRACK_WIDTH / cols;
  const tiles = useMemo(() => {
    const items: { x: number; z: number; light: boolean }[] = [];
    for (let r = 0; r < 2; r++) {
      for (let col = 0; col < cols; col++) {
        items.push({
          x: -HALF_WIDTH + tile / 2 + col * tile,
          z: (r - 0.5) * tile,
          light: (r + col) % 2 === 0,
        });
      }
    }
    return items;
  }, [tile]);

  return (
    <group position={[gate.x, 0.02, gate.z]} rotation={[0, yaw, 0]}>
      {tiles.map((t, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[t.x, 0, t.z]}>
          <planeGeometry args={[tile, tile]} />
          <meshStandardMaterial color={t.light ? "#f0f0f5" : "#101018"} roughness={0.7} />
        </mesh>
      ))}
      {/* Lit gantry over the line */}
      <mesh position={[-HALF_WIDTH, 4, 0]} castShadow>
        <boxGeometry args={[0.6, 8, 0.6]} />
        <meshStandardMaterial color={"#1a1a24"} metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[HALF_WIDTH, 4, 0]} castShadow>
        <boxGeometry args={[0.6, 8, 0.6]} />
        <meshStandardMaterial color={"#1a1a24"} metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0, 8, 0]}>
        <boxGeometry args={[TRACK_WIDTH + 1.2, 1.2, 0.8]} />
        <meshStandardMaterial color={"#0d0d14"} metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0, 8, 0.45]}>
        <planeGeometry args={[TRACK_WIDTH + 1, 0.6]} />
        <meshStandardMaterial
          color={"#00e5ff"}
          emissive={"#00e5ff"}
          emissiveIntensity={3}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function CheckpointGate({ gate, active }: { gate: Gate; active: boolean }) {
  const yaw = Math.atan2(gate.tx, gate.tz);
  const color = active ? "#39ff14" : "#00e5ff";
  const intensity = active ? 3.4 : 1.3;

  return (
    <group position={[gate.x, 0, gate.z]} rotation={[0, yaw, 0]}>
      {[-HALF_WIDTH, HALF_WIDTH].map((x) => (
        <mesh key={x} position={[x, 3, 0]} castShadow>
          <boxGeometry args={[0.4, 6, 0.4]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={intensity}
            toneMapped={false}
          />
        </mesh>
      ))}
      <mesh position={[0, 6, 0]}>
        <boxGeometry args={[TRACK_WIDTH + 0.8, 0.4, 0.3]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={intensity}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

/**
 * Renders the full circuit: ground, asphalt ribbon, neon barrier walls, edge
 * glow, the start/finish line, and the checkpoint gates (the next one glows
 * green). All heavy geometry is memoised once.
 */
export function RaceTrack() {
  const roadGeom = useMemo(buildRoadGeometry, []);
  const leftWall = useMemo(() => buildWallGeometry(1), []);
  const rightWall = useMemo(() => buildWallGeometry(-1), []);

  const checkpointsPassed = useRaceStore((s) => s.checkpointsPassed);
  const nextGate = checkpointsPassed < TOTAL_CHECKPOINTS ? checkpointsPassed + 1 : 0;

  return (
    <group>
      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[900, 900]} />
        <meshStandardMaterial color={"#0e1810"} roughness={1} metalness={0} />
      </mesh>

      {/* Asphalt */}
      <mesh geometry={roadGeom} receiveShadow>
        <meshStandardMaterial color={"#34343c"} roughness={0.92} metalness={0.05} />
      </mesh>

      {/* Neon barrier walls */}
      <mesh geometry={leftWall}>
        <meshStandardMaterial
          color={"#00e5ff"}
          emissive={"#00e5ff"}
          emissiveIntensity={1.7}
          side={THREE.DoubleSide}
          toneMapped={false}
        />
      </mesh>
      <mesh geometry={rightWall}>
        <meshStandardMaterial
          color={"#a855f7"}
          emissive={"#a855f7"}
          emissiveIntensity={1.7}
          side={THREE.DoubleSide}
          toneMapped={false}
        />
      </mesh>

      <StartFinishLine gate={GATES[0]} />

      {GATES.slice(1).map((gate, i) => (
        <CheckpointGate key={i} gate={gate} active={nextGate === i + 1} />
      ))}
    </group>
  );
}
