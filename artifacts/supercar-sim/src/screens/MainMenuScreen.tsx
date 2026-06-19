import { useState } from "react";
import { useGameStore } from "@/store/useGameStore";
import { GameButton } from "@/components/ui/GameButton";
import { Panel } from "@/components/ui/Panel";

interface MenuEntry {
  id: string;
  label: string;
  sub: string;
  icon: React.ReactNode;
  action: () => void;
  variant: "primary" | "secondary" | "gold";
}

export function MainMenuScreen() {
  const setScreen = useGameStore((s) => s.setScreen);
  const [hovered, setHovered] = useState<string | null>(null);

  const menuItems: MenuEntry[] = [
    {
      id: "play",
      label: "Play",
      sub: "Quick Race — Nürburgring",
      icon: <PlayIcon />,
      action: () => setScreen("game"),
      variant: "primary",
    },
    {
      id: "garage",
      label: "Garage",
      sub: "3 vehicles unlocked",
      icon: <GarageIcon />,
      action: () => setScreen("garage"),
      variant: "secondary",
    },
    {
      id: "leaderboard",
      label: "Leaderboard",
      sub: "Global rankings",
      icon: <LeaderboardIcon />,
      action: () => setScreen("leaderboard"),
      variant: "gold",
    },
    {
      id: "settings",
      label: "Settings",
      sub: "Audio, graphics, controls",
      icon: <SettingsIcon />,
      action: () => setScreen("settings"),
      variant: "secondary",
    },
  ];

  return (
    <div className="relative w-full h-full flex overflow-hidden bg-background">
      {/* Background */}
      <div className="absolute inset-0 grid-bg" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 75% 50%, rgba(0,229,255,0.05) 0%, transparent 70%)",
        }}
      />

      {/* Left sidebar */}
      <div className="relative z-10 flex flex-col justify-between w-[380px] shrink-0 h-full border-r border-white/5 px-8 py-10">
        {/* Logo */}
        <div>
          <div className="flex items-center gap-3 mb-10">
            <div className="w-9 h-9 border border-[#00e5ff]/60 rotate-45 flex items-center justify-center shadow-[0_0_10px_rgba(0,229,255,0.3)]">
              <span className="font-mono font-black text-xs text-[#00e5ff] -rotate-45">SC</span>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] neon-text-cyan leading-none">
                Supercar
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30 leading-none mt-0.5">
                Simulator
              </p>
            </div>
          </div>

          {/* Menu items */}
          <nav className="flex flex-col gap-2">
            {menuItems.map((item, idx) => (
              <button
                key={item.id}
                onClick={item.action}
                onMouseEnter={() => setHovered(item.id)}
                onMouseLeave={() => setHovered(null)}
                className="group relative flex items-center gap-4 px-4 py-4 text-left transition-all duration-200 cursor-pointer"
                style={{
                  opacity: 0,
                  animation: `fade-up 0.5s ease forwards`,
                  animationDelay: `${idx * 0.08}s`,
                }}
              >
                {/* Active / hover indicator */}
                <div
                  className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#00e5ff] transition-all duration-200"
                  style={{ opacity: hovered === item.id ? 1 : 0 }}
                />

                {/* Background on hover */}
                <div
                  className="absolute inset-0 bg-white/3 rounded transition-opacity duration-200"
                  style={{ opacity: hovered === item.id ? 1 : 0 }}
                />

                {/* Icon */}
                <span
                  className="relative w-10 h-10 flex items-center justify-center shrink-0 border transition-all duration-200"
                  style={{
                    borderColor:
                      hovered === item.id
                        ? "rgba(0,229,255,0.5)"
                        : "rgba(255,255,255,0.1)",
                    color:
                      hovered === item.id
                        ? "#00e5ff"
                        : "rgba(255,255,255,0.4)",
                    boxShadow:
                      hovered === item.id
                        ? "0 0 12px rgba(0,229,255,0.3)"
                        : "none",
                  }}
                >
                  {item.icon}
                </span>

                {/* Text */}
                <div className="relative">
                  <p
                    className="font-mono text-base uppercase tracking-[0.15em] font-semibold transition-colors duration-200"
                    style={{
                      color:
                        hovered === item.id
                          ? "#fff"
                          : "rgba(255,255,255,0.7)",
                    }}
                  >
                    {item.label}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-white/30 mt-0.5">
                    {item.sub}
                  </p>
                </div>

                {/* Arrow */}
                <div
                  className="absolute right-4 transition-all duration-200"
                  style={{
                    opacity: hovered === item.id ? 1 : 0,
                    transform:
                      hovered === item.id ? "translateX(0)" : "translateX(-4px)",
                    color: "#00e5ff",
                  }}
                >
                  ›
                </div>
              </button>
            ))}
          </nav>
        </div>

        {/* Bottom area */}
        <div className="flex flex-col gap-3">
          <div className="h-px bg-white/5" />
          <GameButton
            variant="ghost"
            size="sm"
            fullWidth
            onClick={() => setScreen("landing")}
          >
            ← Back to Title
          </GameButton>
          <div className="font-mono text-[10px] uppercase tracking-widest text-white/20 text-center">
            Build v1.0.0-alpha • Milestone 1
          </div>
        </div>
      </div>

      {/* Right panel — preview area */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-10 gap-6">
        <FeaturedCarPreview />
        <QuickStats />
      </div>

      {/* Top right nav */}
      <div className="absolute top-6 right-8 flex items-center gap-4 z-20">
        <NavChip label="Online" active />
        <NavChip label="v1.0.0" />
      </div>
    </div>
  );
}

function FeaturedCarPreview() {
  return (
    <Panel
      variant="bordered"
      neonColor="cyan"
      title="Featured Vehicle"
      subtitle="Phantom GT — Unlocked"
      className="w-full max-w-lg"
    >
      <div className="relative py-6 flex items-center justify-center">
        {/* Abstract car graphic */}
        <svg viewBox="0 0 500 160" fill="none" className="w-full max-w-sm">
          <path
            d="M50 110 L80 80 L150 62 L200 45 L280 40 L360 42 L410 55 L460 82 L480 110 Z"
            fill="rgba(0,229,255,0.1)"
            stroke="rgba(0,229,255,0.7)"
            strokeWidth="1.5"
          />
          <path
            d="M155 80 L180 48 L260 30 L330 28 L365 40 L390 55 L370 80"
            fill="rgba(0,229,255,0.05)"
            stroke="rgba(0,229,255,0.5)"
            strokeWidth="1.5"
          />
          <circle cx="130" cy="113" r="24" stroke="rgba(0,229,255,0.7)" strokeWidth="2" fill="rgba(0,0,0,0.5)" />
          <circle cx="130" cy="113" r="14" stroke="rgba(0,229,255,0.3)" strokeWidth="1" fill="none" />
          <circle cx="130" cy="113" r="5" fill="rgba(0,229,255,0.4)" />
          <circle cx="400" cy="113" r="24" stroke="rgba(0,229,255,0.7)" strokeWidth="2" fill="rgba(0,0,0,0.5)" />
          <circle cx="400" cy="113" r="14" stroke="rgba(0,229,255,0.3)" strokeWidth="1" fill="none" />
          <circle cx="400" cy="113" r="5" fill="rgba(0,229,255,0.4)" />
          <ellipse cx="265" cy="138" rx="220" ry="10" fill="rgba(0,229,255,0.05)" />
          <path d="M460 95 L490 100 L488 112 L458 108" fill="rgba(0,229,255,0.25)" stroke="rgba(0,229,255,0.8)" strokeWidth="1" />
          <path d="M50 94 L22 99 L24 111 L52 107" fill="rgba(255,45,85,0.25)" stroke="rgba(255,45,85,0.8)" strokeWidth="1" />
        </svg>

        {/* Glow under car */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-3 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse, rgba(0,229,255,0.3) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Specs row */}
      <div className="grid grid-cols-3 gap-3 mt-2">
        {[
          { label: "0–100", value: "2.8s", unit: "" },
          { label: "Top Speed", value: "342", unit: "km/h" },
          { label: "Power", value: "750", unit: "hp" },
        ].map((s) => (
          <div key={s.label} className="text-center border border-white/5 rounded py-2">
            <p className="font-mono text-xs text-white/30 uppercase tracking-widest">{s.label}</p>
            <p className="font-mono text-lg font-bold neon-text-cyan">
              {s.value}
              <span className="text-xs text-white/40 ml-1">{s.unit}</span>
            </p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function QuickStats() {
  return (
    <div className="grid grid-cols-2 gap-3 w-full max-w-lg">
      {[
        { label: "Best Lap", value: "1:42.38", color: "#00e5ff" },
        { label: "Races Won", value: "0", color: "#ffd700" },
        { label: "Cars Owned", value: "3 / 12", color: "#a855f7" },
        { label: "Rank", value: "Unranked", color: "#ff2d55" },
      ].map((stat) => (
        <Panel key={stat.label} variant="dark" className="px-5 py-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/30">
            {stat.label}
          </p>
          <p
            className="font-mono text-xl font-bold mt-1"
            style={{ color: stat.color }}
          >
            {stat.value}
          </p>
        </Panel>
      ))}
    </div>
  );
}

function NavChip({ label, active }: { label: string; active?: boolean }) {
  return (
    <div
      className="flex items-center gap-1.5 px-3 py-1 border rounded-full font-mono text-[10px] uppercase tracking-widest"
      style={{
        borderColor: active ? "rgba(0,229,255,0.4)" : "rgba(255,255,255,0.1)",
        color: active ? "#00e5ff" : "rgba(255,255,255,0.3)",
      }}
    >
      {active && <span className="w-1.5 h-1.5 rounded-full bg-[#00e5ff] pulse-glow" />}
      {label}
    </div>
  );
}

function PlayIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <polygon points="5,3 19,12 5,21" />
    </svg>
  );
}

function GarageIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="10" width="20" height="11" rx="1" />
      <path d="M2 10 L6 4 L18 4 L22 10" />
      <path d="M9 21 L9 15 L15 15 L15 21" />
    </svg>
  );
}

function LeaderboardIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="11" width="5" height="10" />
      <rect x="9.5" y="6" width="5" height="15" />
      <rect x="17" y="14" width="5" height="7" />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}
