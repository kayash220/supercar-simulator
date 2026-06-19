import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface CarProps {
  color?: string;
  position?: [number, number, number];
}

/**
 * Low-poly placeholder supercar built from primitives.
 * No physics yet (Milestone 3) — it just sits on the start line with a subtle
 * idle bob and glowing underglow for the cinematic shots.
 */
export function Car({ color = "#00e5ff", position = [0, 0, 0] }: CarProps) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    // Gentle idle bob.
    group.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.5) * 0.04;
  });

  return (
    <group ref={group} position={position}>
      {/* Main body */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[2.1, 0.5, 4.4]} />
        <meshStandardMaterial color={"#0d0d16"} metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Lower body / side skirts */}
      <mesh position={[0, 0.28, 0]} castShadow>
        <boxGeometry args={[2.3, 0.3, 4.2]} />
        <meshStandardMaterial color={"#08080f"} metalness={0.7} roughness={0.4} />
      </mesh>

      {/* Cabin */}
      <mesh position={[0, 0.95, -0.2]} castShadow>
        <boxGeometry args={[1.7, 0.55, 2]} />
        <meshStandardMaterial
          color={"#02060a"}
          metalness={0.95}
          roughness={0.1}
        />
      </mesh>

      {/* Hood accent */}
      <mesh position={[0, 0.76, 1.6]}>
        <boxGeometry args={[1.4, 0.06, 1.2]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.2} toneMapped={false} />
      </mesh>

      {/* Rear wing */}
      <mesh position={[0, 1.05, -2.1]} castShadow>
        <boxGeometry args={[2.0, 0.08, 0.5]} />
        <meshStandardMaterial color={"#101018"} metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[-0.8, 0.85, -2.1]}>
        <boxGeometry args={[0.1, 0.4, 0.3]} />
        <meshStandardMaterial color={"#101018"} metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0.8, 0.85, -2.1]}>
        <boxGeometry args={[0.1, 0.4, 0.3]} />
        <meshStandardMaterial color={"#101018"} metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Headlights */}
      <mesh position={[-0.6, 0.55, 2.21]}>
        <boxGeometry args={[0.5, 0.12, 0.05]} />
        <meshStandardMaterial color={"#eaffff"} emissive={"#dffaff"} emissiveIntensity={3} toneMapped={false} />
      </mesh>
      <mesh position={[0.6, 0.55, 2.21]}>
        <boxGeometry args={[0.5, 0.12, 0.05]} />
        <meshStandardMaterial color={"#eaffff"} emissive={"#dffaff"} emissiveIntensity={3} toneMapped={false} />
      </mesh>

      {/* Tail lights */}
      <mesh position={[0, 0.6, -2.21]}>
        <boxGeometry args={[1.6, 0.1, 0.05]} />
        <meshStandardMaterial color={"#ff2d55"} emissive={"#ff2d55"} emissiveIntensity={3} toneMapped={false} />
      </mesh>

      {/* Wheels */}
      <Wheel position={[-1.05, 0.35, 1.4]} />
      <Wheel position={[1.05, 0.35, 1.4]} />
      <Wheel position={[-1.05, 0.35, -1.4]} />
      <Wheel position={[1.05, 0.35, -1.4]} />

      {/* Underglow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
        <planeGeometry args={[2.6, 4.8]} />
        <meshBasicMaterial color={color} transparent opacity={0.18} toneMapped={false} />
      </mesh>
      <pointLight position={[0, 0.1, 0]} intensity={6} color={color} distance={8} decay={2} />
    </group>
  );
}

function Wheel({ position }: { position: [number, number, number] }) {
  return (
    <group position={position} rotation={[0, 0, Math.PI / 2]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.38, 0.38, 0.35, 20]} />
        <meshStandardMaterial color={"#0a0a0f"} metalness={0.3} roughness={0.8} />
      </mesh>
      {/* Rim accent */}
      <mesh position={[0, 0.18, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.04, 16]} />
        <meshStandardMaterial color={"#00e5ff"} emissive={"#00e5ff"} emissiveIntensity={1.5} toneMapped={false} />
      </mesh>
    </group>
  );
}
