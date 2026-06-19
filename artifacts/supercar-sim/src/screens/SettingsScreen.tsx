import { useGameStore } from "@/store/useGameStore";
import { GameButton } from "@/components/ui/GameButton";
import { Panel } from "@/components/ui/Panel";

type Section = "audio" | "graphics" | "controls" | "account";

const SECTIONS: { id: Section; label: string }[] = [
  { id: "audio", label: "Audio" },
  { id: "graphics", label: "Graphics" },
  { id: "controls", label: "Controls" },
  { id: "account", label: "Account" },
];

import { useState } from "react";

export function SettingsScreen() {
  const setScreen = useGameStore((s) => s.setScreen);
  const [activeSection, setActiveSection] = useState<Section>("audio");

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
            <h1 className="font-mono text-sm uppercase tracking-[0.25em] text-white/70">Settings</h1>
            <p className="font-mono text-[10px] text-white/30 uppercase tracking-widest">
              Configure your experience
            </p>
          </div>
        </div>
        <GameButton variant="secondary" size="sm">
          Reset Defaults
        </GameButton>
      </div>

      {/* Body */}
      <div className="relative z-10 flex flex-1 overflow-hidden">
        {/* Sidebar nav */}
        <div className="w-56 shrink-0 border-r border-white/5 py-6 px-4 flex flex-col gap-1">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveSection(s.id)}
              className="w-full text-left px-4 py-3 font-mono text-xs uppercase tracking-[0.2em] transition-all duration-150 rounded"
              style={{
                color:
                  activeSection === s.id ? "#00e5ff" : "rgba(255,255,255,0.4)",
                background:
                  activeSection === s.id ? "rgba(0,229,255,0.07)" : "transparent",
                borderLeft:
                  activeSection === s.id
                    ? "2px solid rgba(0,229,255,0.7)"
                    : "2px solid transparent",
              }}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8">
          {activeSection === "audio" && <AudioSettings />}
          {activeSection === "graphics" && <GraphicsSettings />}
          {activeSection === "controls" && <ControlsSettings />}
          {activeSection === "account" && <AccountSettings />}
        </div>
      </div>
    </div>
  );
}

function AudioSettings() {
  const { masterVolume, sfxVolume, musicVolume, setMasterVolume, setSfxVolume, setMusicVolume } =
    useGameStore();

  return (
    <Panel variant="bordered" neonColor="cyan" title="Audio Settings" className="max-w-lg">
      <div className="flex flex-col gap-6 pt-2">
        <VolumeSlider label="Master Volume" value={masterVolume} onChange={setMasterVolume} />
        <VolumeSlider label="SFX Volume" value={sfxVolume} onChange={setSfxVolume} />
        <VolumeSlider label="Music Volume" value={musicVolume} onChange={setMusicVolume} />

        <div className="flex flex-col gap-2 pt-2 border-t border-white/5">
          {[
            { label: "Engine Audio", sub: "Realistic V8/V10 simulation" },
            { label: "Environmental FX", sub: "Skid marks, wind, crowd" },
            { label: "Voice Feedback", sub: "Pace notes and warnings" },
          ].map((item) => (
            <ToggleRow key={item.label} label={item.label} sub={item.sub} defaultOn />
          ))}
        </div>

        <p className="font-mono text-[10px] text-white/25 uppercase tracking-widest border-t border-white/5 pt-3">
          Full audio engine available in Milestone 2
        </p>
      </div>
    </Panel>
  );
}

function GraphicsSettings() {
  const { graphicsQuality, setGraphicsQuality } = useGameStore();
  const levels = ["low", "medium", "high", "ultra"] as const;

  return (
    <Panel variant="bordered" neonColor="purple" title="Graphics Settings" className="max-w-lg">
      <div className="flex flex-col gap-6 pt-2">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/30 mb-3">Quality Preset</p>
          <div className="grid grid-cols-4 gap-2">
            {levels.map((level) => (
              <button
                key={level}
                onClick={() => setGraphicsQuality(level)}
                className="py-2 border rounded font-mono text-[10px] uppercase tracking-widest transition-all duration-150"
                style={{
                  borderColor:
                    graphicsQuality === level
                      ? "rgba(168,85,247,0.6)"
                      : "rgba(255,255,255,0.1)",
                  color:
                    graphicsQuality === level
                      ? "#a855f7"
                      : "rgba(255,255,255,0.35)",
                  background:
                    graphicsQuality === level
                      ? "rgba(168,85,247,0.1)"
                      : "transparent",
                }}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/5 pt-4">
          {[
            { label: "Motion Blur", sub: "Speed-based blur effect" },
            { label: "Ambient Occlusion", sub: "Enhanced shadow depth" },
            { label: "Reflections", sub: "Real-time surface reflections" },
            { label: "Particle FX", sub: "Tire smoke, sparks, dust" },
            { label: "HDR Rendering", sub: "High dynamic range output" },
          ].map((item, i) => (
            <ToggleRow key={item.label} label={item.label} sub={item.sub} defaultOn={i < 3} />
          ))}
        </div>

        <p className="font-mono text-[10px] text-white/25 uppercase tracking-widest border-t border-white/5 pt-3">
          3D renderer powered by Three.js + React Three Fiber
        </p>
      </div>
    </Panel>
  );
}

function ControlsSettings() {
  const bindings = [
    { action: "Accelerate", key: "W / ↑" },
    { action: "Brake / Reverse", key: "S / ↓" },
    { action: "Steer Left", key: "A / ←" },
    { action: "Steer Right", key: "D / →" },
    { action: "Handbrake", key: "Space" },
    { action: "Gear Up", key: "Shift" },
    { action: "Gear Down", key: "Ctrl" },
    { action: "Camera Mode", key: "C" },
    { action: "Pause", key: "Esc" },
  ];

  return (
    <Panel variant="bordered" neonColor="cyan" title="Controls" subtitle="Keyboard & Gamepad" className="max-w-lg">
      <div className="flex flex-col gap-1 pt-2">
        {bindings.map((b) => (
          <div
            key={b.action}
            className="flex items-center justify-between px-3 py-2.5 border-b border-white/3 hover:bg-white/3 rounded"
          >
            <span className="font-mono text-xs text-white/50 uppercase tracking-wider">{b.action}</span>
            <kbd className="px-2.5 py-1 bg-white/5 border border-white/10 rounded font-mono text-[10px] text-[#00e5ff] tracking-wider">
              {b.key}
            </kbd>
          </div>
        ))}
        <p className="font-mono text-[10px] text-white/25 uppercase tracking-widest pt-4">
          Gamepad support & key rebinding in Milestone 3
        </p>
      </div>
    </Panel>
  );
}

function AccountSettings() {
  return (
    <Panel variant="bordered" neonColor="gold" title="Account" className="max-w-lg">
      <div className="flex flex-col gap-4 pt-2">
        <div className="flex items-center gap-4 p-4 bg-white/3 rounded border border-white/5">
          <div className="w-12 h-12 rounded-full border-2 border-[#ffd700]/40 bg-[#ffd700]/10 flex items-center justify-center">
            <span className="font-mono font-bold text-[#ffd700]">G</span>
          </div>
          <div>
            <p className="font-mono text-sm text-white/80">Guest Driver</p>
            <p className="font-mono text-xs text-white/30 uppercase tracking-widest">Not signed in</p>
          </div>
        </div>

        <GameButton variant="gold" size="md" fullWidth disabled>
          Sign In (Coming Soon)
        </GameButton>
        <GameButton variant="secondary" size="md" fullWidth disabled>
          Create Account (Coming Soon)
        </GameButton>

        <p className="font-mono text-[10px] text-white/25 uppercase tracking-widest text-center">
          Online features and progress sync in Milestone 2
        </p>
      </div>
    </Panel>
  );
}

function VolumeSlider({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex items-center gap-4">
      <span className="font-mono text-[10px] uppercase tracking-widest text-white/40 w-28">{label}</span>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="flex-1 h-0.5 bg-white/10 appearance-none cursor-pointer rounded-full"
        style={{
          accentColor: "#00e5ff",
        }}
      />
      <span className="font-mono text-xs neon-text-cyan w-8 text-right">{value}</span>
    </div>
  );
}

function ToggleRow({
  label,
  sub,
  defaultOn,
}: {
  label: string;
  sub: string;
  defaultOn?: boolean;
}) {
  const [on, setOn] = useState(defaultOn ?? false);

  return (
    <div className="flex items-center justify-between py-2 px-3 hover:bg-white/3 rounded">
      <div>
        <p className="font-mono text-xs text-white/60 uppercase tracking-wider">{label}</p>
        <p className="font-mono text-[10px] text-white/25 uppercase tracking-widest">{sub}</p>
      </div>
      <button
        onClick={() => setOn((v) => !v)}
        className="relative w-10 h-5 rounded-full border transition-all duration-200"
        style={{
          borderColor: on ? "rgba(0,229,255,0.5)" : "rgba(255,255,255,0.1)",
          background: on ? "rgba(0,229,255,0.15)" : "rgba(255,255,255,0.03)",
        }}
      >
        <span
          className="absolute top-0.5 w-4 h-4 rounded-full transition-all duration-200"
          style={{
            left: on ? "calc(100% - 18px)" : "2px",
            background: on ? "#00e5ff" : "rgba(255,255,255,0.2)",
            boxShadow: on ? "0 0 6px #00e5ff" : "none",
          }}
        />
      </button>
    </div>
  );
}
