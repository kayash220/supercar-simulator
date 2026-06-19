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
 * the game world inside Suspense. Explicit fill styles guarantee the canvas
 * never collapses to zero height.
 */
export function GameCanvas({ carColor, onReady }: GameCanvasProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
      }}
      camera={{ position: [0, 6.5, 20], fov: 55, near: 0.1, far: 600 }}
      onCreated={() => onReady?.()}
    >
      <Suspense fallback={null}>
        <GameRoot carColor={carColor} />
      </Suspense>
    </Canvas>
  );
}
