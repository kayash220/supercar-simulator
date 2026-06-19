import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { GameRoot } from "./GameRoot";

interface GameCanvasProps {
  carColor?: string;
  onReady?: () => void;
}

/**
 * React Three Fiber canvas wrapper. Holds renderer config tuned for smooth
 * browser performance (capped DPR, soft shadows, ACES tone mapping) and mounts
 * the game world inside Suspense.
 */
export function GameCanvas({ carColor, onReady }: GameCanvasProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.1,
      }}
      camera={{ position: [16, 6, 28], fov: 50, near: 0.1, far: 400 }}
      onCreated={() => onReady?.()}
    >
      <Suspense fallback={null}>
        <GameRoot carColor={carColor} />
      </Suspense>
    </Canvas>
  );
}
