import { useGameStore } from "@/store/useGameStore";
import { GameButton } from "@/components/ui/GameButton";

export function GameScreen() {
  const setScreen = useGameStore((s) => s.setScreen);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center bg-background overflow-hidden">
      <div className="absolute inset-0 grid-bg" />

      {/* Simulated viewport frame */}
      <div className="relative z-10 w-full max-w-4xl aspect-video border border-[#00e5ff]/20 rounded-lg overflow-hidden">
        {/* Dark "game world" placeholder */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050a12] via-[#080e18] to-[#030609]">
          {/* Horizon line */}
          <div className="absolute top-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00e5ff]/20 to-transparent" />

          {/* Road lines */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 flex flex-col items-center gap-6 pb-6">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="w-2 h-8 bg-white/30 rounded-full"
                style={{ opacity: 1 - i * 0.18 }}
              />
            ))}
          </div>

          {/* Track surface */}
          <div
            className="absolute bottom-0 left-0 right-0 h-1/3"
            style={{
              background: "linear-gradient(180deg, transparent 0%, rgba(30,35,45,0.8) 100%)",
            }}
          />

          {/* Mountain silhouettes */}
          <svg
            viewBox="0 0 800 200"
            fill="none"
            className="absolute bottom-1/3 left-0 right-0 w-full opacity-20"
          >
            <path d="M0 200 L100 60 L200 120 L350 20 L480 100 L600 40 L720 90 L800 200 Z" fill="rgba(0,229,255,0.15)" />
          </svg>
        </div>

        {/* HUD overlay */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Speed */}
          <div className="absolute bottom-6 left-6 text-left">
            <p className="font-mono text-5xl font-black neon-text-cyan leading-none">000</p>
            <p className="font-mono text-xs uppercase tracking-widest text-white/40">km/h</p>
          </div>

          {/* Gear */}
          <div className="absolute bottom-6 right-6 text-right">
            <p className="font-mono text-5xl font-black text-white/60 leading-none">N</p>
            <p className="font-mono text-xs uppercase tracking-widest text-white/40">Gear</p>
          </div>

          {/* Lap timer */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 text-center">
            <p className="font-mono text-2xl font-bold text-white/70">0:00.000</p>
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/30">Lap 1 / 3</p>
          </div>

          {/* RPM bar */}
          <div className="absolute bottom-16 left-6 right-6 h-1 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full w-0 bg-gradient-to-r from-[#00e5ff] via-[#a855f7] to-[#ff2d55] rounded-full" />
          </div>

          {/* Mini-map placeholder */}
          <div className="absolute top-4 right-4 w-20 h-20 border border-white/10 rounded-full bg-black/40 flex items-center justify-center">
            <span className="font-mono text-[8px] text-white/20 uppercase tracking-widest">Map</span>
          </div>
        </div>

        {/* Center overlay — COMING SOON */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-10">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#00e5ff]/10 border border-[#00e5ff]/30 rounded-full mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00e5ff] pulse-glow" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#00e5ff]">
                Milestone 2
              </span>
            </div>
            <h2 className="font-mono text-2xl font-black uppercase tracking-tight text-white mb-2">
              3D Game World
            </h2>
            <p className="font-mono text-xs text-white/40 uppercase tracking-widest max-w-xs">
              Physics simulation, vehicle controls, and track environment coming in the next milestone
            </p>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="relative z-10 mt-6 flex gap-3">
        <GameButton variant="ghost" size="sm" onClick={() => setScreen("menu")}>
          ← Back to Menu
        </GameButton>
        <GameButton variant="secondary" size="sm" disabled>
          Start Race (Milestone 2)
        </GameButton>
      </div>
    </div>
  );
}
