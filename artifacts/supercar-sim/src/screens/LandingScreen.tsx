import { useEffect, useState } from "react";
import { useGameStore } from "@/store/useGameStore";
import { GameButton } from "@/components/ui/GameButton";

export function LandingScreen() {
  const setScreen = useGameStore((s) => s.setScreen);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-background">
      {/* Background — deep perspective grid */}
      <div className="absolute inset-0 grid-bg" />

      {/* Radial spotlight from bottom */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[120vw] h-[60vh] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center bottom, rgba(0,229,255,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Purple glow top-right */}
      <div
        className="absolute top-0 right-0 w-[50vw] h-[50vh] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at top right, rgba(168,85,247,0.07) 0%, transparent 60%)",
        }}
      />

      {/* Animated racing lines */}
      <RacingLines />

      {/* Car silhouette */}
      <CarSilhouette />

      {/* Hero text */}
      <div
        className="relative z-10 flex flex-col items-center text-center"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 0.8s ease, transform 0.8s ease",
        }}
      >
        {/* Top label */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-px racing-stripe" />
          <span className="font-mono text-xs uppercase tracking-[0.35em] text-white/40">
            Premium Racing Experience
          </span>
          <div className="w-12 h-px racing-stripe" />
        </div>

        {/* Main title */}
        <h1
          className="font-mono font-black uppercase leading-none mb-2"
          style={{ fontSize: "clamp(3rem, 10vw, 7rem)", letterSpacing: "-0.02em" }}
        >
          <span className="neon-text-cyan">SUPER</span>
          <br />
          <span className="text-white/90">CAR</span>
          <br />
          <span className="gradient-text-cyan-purple">SIMULATOR</span>
        </h1>

        {/* Tagline */}
        <p
          className="mt-4 font-mono text-sm uppercase tracking-[0.3em] text-white/40"
          style={{
            opacity: visible ? 1 : 0,
            transition: "opacity 1s ease 0.4s",
          }}
        >
          Feel Every Curve. Master Every Apex.
        </p>

        {/* Version badge */}
        <div className="mt-3 flex items-center gap-2">
          <span className="px-2 py-0.5 bg-[#00e5ff]/10 border border-[#00e5ff]/30 rounded font-mono text-[10px] uppercase tracking-widest text-[#00e5ff]/70">
            v1.0 Milestone 1
          </span>
          <span className="px-2 py-0.5 bg-[#a855f7]/10 border border-[#a855f7]/30 rounded font-mono text-[10px] uppercase tracking-widest text-[#a855f7]/70">
            Alpha
          </span>
        </div>

        {/* Build proof — confirms the correct files are rendering */}
        <div className="mt-4">
          <span className="px-3 py-1 bg-[#39ff14]/15 border border-[#39ff14]/50 rounded font-mono text-xs uppercase tracking-[0.25em] text-[#39ff14] shadow-[0_0_12px_rgba(57,255,20,0.4)]">
            ✓ Milestone 2 Wired
          </span>
        </div>

        {/* CTA */}
        <div
          className="mt-14 flex flex-col items-center gap-4"
          style={{
            opacity: visible ? 1 : 0,
            transition: "opacity 1s ease 0.7s",
          }}
        >
          <GameButton
            variant="primary"
            size="xl"
            neon
            onClick={() => setScreen("game")}
          >
            Enter Game
          </GameButton>
          <button
            onClick={() => setScreen("menu")}
            className="font-mono text-xs text-white/40 hover:text-[#00e5ff] uppercase tracking-widest transition-colors cursor-pointer"
          >
            or open Main Menu →
          </button>
          <span className="font-mono text-xs text-white/25 uppercase tracking-widest">
            Press Enter to drop into the 3D scene
          </span>
        </div>
      </div>

      {/* Bottom HUD strip */}
      <div className="absolute bottom-0 left-0 right-0 h-14 flex items-center justify-between px-8 border-t border-white/5">
        <div className="flex items-center gap-6">
          <StatusBadge label="Physics" value="Rapier" color="cyan" />
          <StatusBadge label="Renderer" value="Three.js" color="purple" />
          <StatusBadge label="Engine" value="React 18" color="gold" />
        </div>
        <div className="font-mono text-xs text-white/20 uppercase tracking-widest">
          © 2025 Supercar Sim
        </div>
      </div>

      {/* Corner logo */}
      <div className="absolute top-6 left-8 flex items-center gap-3">
        <div className="w-7 h-7 border border-[#00e5ff]/50 rotate-45 flex items-center justify-center">
          <span className="font-mono font-black text-[9px] text-[#00e5ff] -rotate-45">
            SC
          </span>
        </div>
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-white/40">
          Supercar Sim
        </span>
      </div>
    </div>
  );
}

function RacingLines() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Horizontal sweep lines */}
      {[15, 35, 65, 85].map((top, i) => (
        <div
          key={i}
          className="absolute left-0 right-0 h-px"
          style={{
            top: `${top}%`,
            background:
              "linear-gradient(90deg, transparent 0%, rgba(0,229,255,0.06) 30%, rgba(0,229,255,0.12) 50%, rgba(0,229,255,0.06) 70%, transparent 100%)",
            animation: `slide-right ${3 + i * 0.7}s ease-in-out infinite`,
            animationDelay: `${i * 0.4}s`,
          }}
        />
      ))}

      {/* Diagonal accent lines */}
      <div
        className="absolute top-0 right-[15%] w-px h-full"
        style={{
          background:
            "linear-gradient(180deg, transparent, rgba(168,85,247,0.1) 40%, rgba(168,85,247,0.15) 60%, transparent)",
          transform: "skewX(-15deg)",
        }}
      />
      <div
        className="absolute top-0 right-[20%] w-px h-full"
        style={{
          background:
            "linear-gradient(180deg, transparent, rgba(0,229,255,0.06) 40%, rgba(0,229,255,0.1) 60%, transparent)",
          transform: "skewX(-15deg)",
        }}
      />
    </div>
  );
}

function CarSilhouette() {
  return (
    <div className="absolute bottom-[12%] left-1/2 -translate-x-1/2 w-full max-w-3xl pointer-events-none select-none">
      {/* SVG supercar silhouette */}
      <svg
        viewBox="0 0 800 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full opacity-25"
        style={{ filter: "drop-shadow(0 0 30px rgba(0,229,255,0.4))" }}
      >
        {/* Body */}
        <path
          d="M80 160 L120 120 L200 100 L260 70 L380 55 L500 55 L580 70 L660 100 L720 130 L740 160 Z"
          fill="rgba(0,229,255,0.15)"
          stroke="rgba(0,229,255,0.6)"
          strokeWidth="1.5"
        />
        {/* Roof */}
        <path
          d="M240 100 L280 60 L380 40 L480 38 L540 45 L580 70"
          fill="rgba(0,229,255,0.08)"
          stroke="rgba(0,229,255,0.5)"
          strokeWidth="1.5"
        />
        {/* Front splitter */}
        <path
          d="M720 145 L760 150 L755 160 L715 158"
          fill="rgba(0,229,255,0.12)"
          stroke="rgba(0,229,255,0.5)"
          strokeWidth="1"
        />
        {/* Rear diffuser */}
        <path
          d="M80 148 L50 152 L48 162 L85 160"
          fill="rgba(0,229,255,0.12)"
          stroke="rgba(0,229,255,0.5)"
          strokeWidth="1"
        />
        {/* Windows */}
        <path
          d="M255 98 L285 64 L370 44 L460 42 L500 56 L560 70 L540 98"
          fill="rgba(0,229,255,0.06)"
          stroke="rgba(0,229,255,0.35)"
          strokeWidth="1"
        />
        {/* Wheels */}
        <circle cx="190" cy="162" r="32" stroke="rgba(0,229,255,0.5)" strokeWidth="2" fill="rgba(0,229,255,0.05)" />
        <circle cx="190" cy="162" r="20" stroke="rgba(0,229,255,0.3)" strokeWidth="1" fill="none" />
        <circle cx="190" cy="162" r="8" fill="rgba(0,229,255,0.2)" />

        <circle cx="630" cy="162" r="32" stroke="rgba(0,229,255,0.5)" strokeWidth="2" fill="rgba(0,229,255,0.05)" />
        <circle cx="630" cy="162" r="20" stroke="rgba(0,229,255,0.3)" strokeWidth="1" fill="none" />
        <circle cx="630" cy="162" r="8" fill="rgba(0,229,255,0.2)" />

        {/* Ground shadow */}
        <ellipse cx="410" cy="196" rx="340" ry="12" fill="rgba(0,229,255,0.06)" />

        {/* Headlights */}
        <path d="M718 120 L748 125 L745 140 L715 136" fill="rgba(0,229,255,0.3)" stroke="rgba(0,229,255,0.8)" strokeWidth="1" />
        {/* Tail lights */}
        <path d="M82 118 L55 122 L58 138 L85 134" fill="rgba(255,45,85,0.3)" stroke="rgba(255,45,85,0.8)" strokeWidth="1" />

        {/* Door line */}
        <path d="M290 100 L300 155" stroke="rgba(0,229,255,0.2)" strokeWidth="1" />
        <path d="M500 98 L510 156" stroke="rgba(0,229,255,0.2)" strokeWidth="1" />

        {/* Side vents */}
        <path d="M600 115 L640 108 L642 118 L602 125" fill="rgba(0,229,255,0.08)" stroke="rgba(0,229,255,0.3)" strokeWidth="1" />
        <path d="M600 128 L640 122 L642 130 L602 137" fill="rgba(0,229,255,0.08)" stroke="rgba(0,229,255,0.3)" strokeWidth="1" />
      </svg>
    </div>
  );
}

interface StatusBadgeProps {
  label: string;
  value: string;
  color: "cyan" | "purple" | "gold";
}

const colorMap = {
  cyan: { dot: "bg-[#00e5ff]", text: "text-[#00e5ff]", glow: "shadow-[0_0_6px_#00e5ff]" },
  purple: { dot: "bg-[#a855f7]", text: "text-[#a855f7]", glow: "shadow-[0_0_6px_#a855f7]" },
  gold: { dot: "bg-[#ffd700]", text: "text-[#ffd700]", glow: "shadow-[0_0_6px_#ffd700]" },
};

function StatusBadge({ label, value, color }: StatusBadgeProps) {
  const c = colorMap[color];
  return (
    <div className="flex items-center gap-2">
      <div className={`w-1.5 h-1.5 rounded-full ${c.dot} ${c.glow} pulse-glow`} />
      <span className="font-mono text-[10px] uppercase tracking-widest text-white/30">
        {label}:{" "}
        <span className={c.text}>{value}</span>
      </span>
    </div>
  );
}
