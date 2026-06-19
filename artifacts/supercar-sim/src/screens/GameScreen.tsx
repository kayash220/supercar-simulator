import { useEffect, useMemo, useState } from "react";
import { useGameStore } from "@/store/useGameStore";
import { GameButton } from "@/components/ui/GameButton";
import { GameCanvas } from "@/game/GameCanvas";
import {
  CanvasErrorBoundary,
  WebGLFallback,
  isWebGLAvailable,
} from "@/game/WebGLFallback";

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
  const [created, setCreated] = useState(false);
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

  // Smoothly reveal the scene shortly after the canvas reports ready.
  useEffect(() => {
    if (!created) return undefined;
    const t = setTimeout(() => setReady(true), 400);
    return () => clearTimeout(t);
  }, [created]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#1a0f2e]">
      {/* 3D scene */}
      <div className="absolute inset-0">
        {webglOk ? (
          <CanvasErrorBoundary fallback={<WebGLFallback onExit={() => setScreen("menu")} />}>
            <GameCanvas carColor={carColor} onReady={() => setCreated(true)} />
          </CanvasErrorBoundary>
        ) : (
          <WebGLFallback onExit={() => setScreen("menu")} />
        )}
      </div>

      {/* Smooth loading overlay */}
      <div
        className="absolute inset-0 z-30 flex items-center justify-center bg-background transition-opacity duration-700 pointer-events-none"
        style={{ opacity: ready ? 0 : 1 }}
      >
        <div className="flex flex-col items-center gap-5">
          <div className="relative">
            <div
              className="w-14 h-14 border-2 border-[#00e5ff]/30 border-t-[#00e5ff] rounded-full"
              style={{ animation: "spin 0.9s linear infinite" }}
            />
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] neon-text-cyan">
            Building Circuit
          </p>
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/30">
            Loading {carName} · Nürburgring
          </p>
        </div>
      </div>

      {/* HUD overlay */}
      <div
        className="absolute inset-0 z-20 pointer-events-none transition-opacity duration-700"
        style={{ opacity: ready ? 1 : 0 }}
      >
        {/* Top bar */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3 pointer-events-auto">
            <GameButton variant="ghost" size="sm" onClick={() => setScreen("menu")}>
              ← Exit
            </GameButton>
            <div className="glass-panel-dark px-3 py-1.5 rounded flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00e5ff] pulse-glow" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-white/60">
                Cinematic Preview
              </span>
            </div>
          </div>

          <div className="glass-panel-dark px-4 py-1.5 rounded text-right">
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/30 leading-none">
              Vehicle
            </p>
            <p className="font-mono text-xs uppercase tracking-wider leading-none mt-1" style={{ color: carColor }}>
              {carName}
            </p>
          </div>
        </div>

        {/* Bottom hint */}
        <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-6 py-4">
          <div className="glass-panel-dark px-4 py-2 rounded">
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/40">
              Press <span className="text-[#00e5ff]">Esc</span> or click Exit to return
            </p>
          </div>
          <div className="glass-panel-dark px-4 py-2 rounded">
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/40">
              Driving controls arrive in{" "}
              <span className="text-[#a855f7]">Milestone 3</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
