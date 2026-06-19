import { useEffect, useMemo, useState } from "react";
import { useGameStore } from "@/store/useGameStore";
import { GameButton } from "@/components/ui/GameButton";
import { GameCanvas } from "@/game/GameCanvas";
import {
  CanvasErrorBoundary,
  WebGLFallback,
  isWebGLAvailable,
} from "@/game/WebGLFallback";
import { GameHUD } from "@/ui/hud/GameHUD";

const CAR_COLORS: Record<string, string> = {
  "phantom-gt": "#00e5ff",
  "vortex-rs": "#a855f7",
  "storm-x": "#ffd700",
  "nightfall-v8": "#ff2d55",
};

const CAR_NAMES: Record<string, string> = {
  "phantom-gt": "Phantom GT",
  "vortex-rs": "Vortex RS",
  "storm-x": "Storm X",
  "nightfall-v8": "Nightfall V8",
};

export function GameScreen() {
  const setScreen = useGameStore((s) => s.setScreen);
  const selectedCar = useGameStore((s) => s.selectedCar);
  const [ready, setReady] = useState(false);

  const carColor = CAR_COLORS[selectedCar] ?? "#00e5ff";
  const carName = CAR_NAMES[selectedCar] ?? "Phantom GT";
  const webglOk = useMemo(() => isWebGLAvailable(), []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setScreen("menu");
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setScreen]);

  // Safety reveal: the loading overlay always clears, even if onCreated is slow
  // or never fires, so it can never permanently hide the scene.
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden bg-[#23123d]">
      {/* 3D scene — fills the entire screen */}
      <div className="absolute inset-0 w-full h-full">
        {webglOk ? (
          <CanvasErrorBoundary fallback={<WebGLFallback onExit={() => setScreen("menu")} />}>
            <GameCanvas carColor={carColor} onReady={() => setReady(true)} />
          </CanvasErrorBoundary>
        ) : (
          <WebGLFallback onExit={() => setScreen("menu")} />
        )}
      </div>

      {/* Smooth loading overlay (fades out once the canvas is ready) */}
      <div
        className="absolute inset-0 z-30 flex items-center justify-center bg-background transition-opacity duration-700 pointer-events-none"
        style={{ opacity: ready ? 0 : 1 }}
      >
        <div className="flex flex-col items-center gap-5">
          <div
            className="w-14 h-14 border-2 border-[#00e5ff]/30 border-t-[#00e5ff] rounded-full"
            style={{ animation: "spin 0.9s linear infinite" }}
          />
          <p className="font-mono text-xs uppercase tracking-[0.3em] neon-text-cyan">
            Building Circuit
          </p>
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/30">
            Loading {carName} · Nürburgring
          </p>
        </div>
      </div>

      {/* In-game HUD overlay */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        {/* Top-center: unmissable scene-active banner */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-2 glass-panel-dark px-5 py-2 rounded-full border border-[#39ff14]/40 shadow-[0_0_14px_rgba(57,255,20,0.35)]">
          <span className="w-2 h-2 rounded-full bg-[#39ff14] pulse-glow shadow-[0_0_8px_#39ff14]" />
          <p className="font-mono text-sm uppercase tracking-[0.3em] text-[#39ff14] font-bold">
            3D Scene Active
          </p>
        </div>

        {/* Top-left: Back to Title button */}
        <div className="absolute top-4 left-4 pointer-events-auto">
          <GameButton variant="primary" size="sm" onClick={() => setScreen("menu")}>
            ← Back to Menu
          </GameButton>
        </div>

        {/* Top-right: vehicle badge */}
        <div className="absolute top-4 right-4 glass-panel-dark px-4 py-2 rounded">
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/30 leading-none">
            Vehicle
          </p>
          <p
            className="font-mono text-xs uppercase tracking-wider leading-none mt-1"
            style={{ color: carColor }}
          >
            {carName}
          </p>
        </div>

        {/* Speed / nitro readouts + controls cheat-sheet */}
        <GameHUD />
      </div>
    </div>
  );
}
