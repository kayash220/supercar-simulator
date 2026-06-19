import { useState } from "react";
import { useGameStore } from "@/store/useGameStore";
import { GameButton } from "@/components/ui/GameButton";
import { Panel } from "@/components/ui/Panel";

const CARS = [
  {
    id: "phantom-gt",
    name: "Phantom GT",
    make: "Apex",
    class: "S",
    topSpeed: 342,
    acceleration: 2.8,
    handling: 94,
    power: 750,
    locked: false,
    color: "#00e5ff",
  },
  {
    id: "vortex-rs",
    name: "Vortex RS",
    make: "Zenith",
    class: "A",
    topSpeed: 318,
    acceleration: 3.2,
    handling: 88,
    power: 640,
    locked: false,
    color: "#a855f7",
  },
  {
    id: "storm-x",
    name: "Storm X",
    make: "Crimson",
    class: "A",
    topSpeed: 305,
    acceleration: 3.6,
    handling: 85,
    power: 590,
    locked: false,
    color: "#ffd700",
  },
  {
    id: "nightfall-v8",
    name: "Nightfall V8",
    make: "Shadow",
    class: "S+",
    topSpeed: 368,
    acceleration: 2.4,
    handling: 97,
    power: 920,
    locked: true,
    color: "#ff2d55",
  },
];

export function GarageScreen() {
  const setScreen = useGameStore((s) => s.setScreen);
  const selectedCar = useGameStore((s) => s.selectedCar);
  const setSelectedCar = useGameStore((s) => s.setSelectedCar);
  const [activeId, setActiveId] = useState(selectedCar);

  const active = CARS.find((c) => c.id === activeId) ?? CARS[0];

  return (
    <div className="relative w-full h-full flex flex-col overflow-hidden bg-background">
      <div className="absolute inset-0 grid-bg" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between px-8 py-5 border-b border-white/5">
        <div className="flex items-center gap-4">
          <GameButton variant="ghost" size="sm" onClick={() => setScreen("menu")}>
            ← Menu
          </GameButton>
          <div className="w-px h-5 bg-white/10" />
          <div>
            <h1 className="font-mono text-sm uppercase tracking-[0.25em] neon-text-cyan">Garage</h1>
            <p className="font-mono text-[10px] text-white/30 uppercase tracking-widest">
              3 of 12 vehicles unlocked
            </p>
          </div>
        </div>
        <div className="font-mono text-xs uppercase tracking-widest text-white/25">
          Select your vehicle
        </div>
      </div>

      {/* Body */}
      <div className="relative z-10 flex flex-1 overflow-hidden">
        {/* Car list */}
        <div className="w-72 shrink-0 border-r border-white/5 overflow-y-auto py-4 px-4 flex flex-col gap-2">
          {CARS.map((car) => (
            <button
              key={car.id}
              onClick={() => !car.locked && setActiveId(car.id)}
              className="w-full text-left transition-all duration-150"
              disabled={car.locked}
            >
              <Panel
                variant={activeId === car.id ? "bordered" : "default"}
                neonColor="cyan"
                className={`px-4 py-3 transition-all duration-150 ${
                  car.locked ? "opacity-40 cursor-not-allowed" : "cursor-pointer hover:bg-white/3"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: car.color, boxShadow: `0 0 6px ${car.color}` }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-mono text-xs text-white/80 uppercase tracking-wider truncate">
                      {car.name}
                    </p>
                    <p className="font-mono text-[10px] text-white/30 uppercase tracking-widest">
                      {car.make} · Class {car.class}
                    </p>
                  </div>
                  {car.locked ? (
                    <span className="text-white/20 text-xs">🔒</span>
                  ) : activeId === car.id ? (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00e5ff] shadow-[0_0_6px_#00e5ff]" />
                  ) : null}
                </div>
              </Panel>
            </button>
          ))}
        </div>

        {/* Detail view */}
        <div className="flex-1 flex flex-col items-center justify-center p-8 gap-6">
          {/* Car display */}
          <div className="relative w-full max-w-lg">
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `radial-gradient(ellipse, ${active.color}10 0%, transparent 70%)`,
              }}
            />
            <svg viewBox="0 0 500 160" fill="none" className="w-full">
              <path
                d="M50 110 L80 80 L150 62 L200 45 L280 40 L360 42 L410 55 L460 82 L480 110 Z"
                fill={`${active.color}15`}
                stroke={`${active.color}cc`}
                strokeWidth="1.5"
              />
              <path
                d="M155 80 L180 48 L260 30 L330 28 L365 40 L390 55 L370 80"
                fill={`${active.color}08`}
                stroke={`${active.color}88`}
                strokeWidth="1.5"
              />
              <circle cx="130" cy="113" r="24" stroke={`${active.color}cc`} strokeWidth="2" fill="rgba(0,0,0,0.5)" />
              <circle cx="130" cy="113" r="14" stroke={`${active.color}44`} strokeWidth="1" fill="none" />
              <circle cx="130" cy="113" r="5" fill={`${active.color}66`} />
              <circle cx="400" cy="113" r="24" stroke={`${active.color}cc`} strokeWidth="2" fill="rgba(0,0,0,0.5)" />
              <circle cx="400" cy="113" r="14" stroke={`${active.color}44`} strokeWidth="1" fill="none" />
              <circle cx="400" cy="113" r="5" fill={`${active.color}66`} />
              <ellipse cx="265" cy="138" rx="220" ry="10" fill={`${active.color}08`} />
            </svg>
          </div>

          {/* Name */}
          <div className="text-center">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/30">{active.make}</p>
            <h2
              className="font-mono text-3xl font-black uppercase tracking-tight"
              style={{ color: active.color, textShadow: `0 0 20px ${active.color}66` }}
            >
              {active.name}
            </h2>
            <span className="inline-block mt-1 px-2 py-0.5 border rounded font-mono text-[10px] uppercase tracking-widest" style={{ borderColor: `${active.color}44`, color: `${active.color}` }}>
              Class {active.class}
            </span>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-4 gap-3 w-full max-w-lg">
            {[
              { label: "Top Speed", value: `${active.topSpeed}`, unit: "km/h" },
              { label: "0–100", value: `${active.acceleration}`, unit: "sec" },
              { label: "Handling", value: `${active.handling}`, unit: "/100" },
              { label: "Power", value: `${active.power}`, unit: "hp" },
            ].map((s) => (
              <Panel key={s.label} variant="dark" className="text-center px-3 py-3">
                <p className="font-mono text-[9px] uppercase tracking-widest text-white/30">{s.label}</p>
                <p className="font-mono text-lg font-bold mt-1" style={{ color: active.color }}>
                  {s.value}
                  <span className="text-[10px] text-white/30 ml-0.5">{s.unit}</span>
                </p>
              </Panel>
            ))}
          </div>

          {/* Stat bars */}
          <div className="w-full max-w-lg flex flex-col gap-2">
            {[
              { label: "Speed", pct: (active.topSpeed / 400) * 100 },
              { label: "Acceleration", pct: ((5 - active.acceleration) / 3) * 100 },
              { label: "Handling", pct: active.handling },
              { label: "Power", pct: (active.power / 1000) * 100 },
            ].map((bar) => (
              <div key={bar.label} className="flex items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-widest text-white/30 w-24 text-right">
                  {bar.label}
                </span>
                <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${bar.pct}%`,
                      background: `linear-gradient(90deg, ${active.color}, ${active.color}aa)`,
                      boxShadow: `0 0 8px ${active.color}66`,
                    }}
                  />
                </div>
                <span className="font-mono text-[10px] text-white/20 w-8">
                  {Math.round(bar.pct)}
                </span>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <GameButton
              variant="primary"
              size="md"
              onClick={() => {
                setSelectedCar(active.id);
                setScreen("menu");
              }}
            >
              Select Vehicle
            </GameButton>
            <GameButton variant="secondary" size="md" disabled>
              Upgrade (Soon)
            </GameButton>
          </div>
        </div>
      </div>
    </div>
  );
}
