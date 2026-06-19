import { Speedometer } from "./Speedometer";
import { NitroMeter } from "./NitroMeter";

const CONTROLS: { keys: string; label: string }[] = [
  { keys: "W / ↑", label: "Accelerate" },
  { keys: "S / ↓", label: "Brake · Reverse" },
  { keys: "A / D", label: "Steer" },
  { keys: "Space", label: "Drift" },
  { keys: "Shift", label: "Nitro" },
  { keys: "R", label: "Reset" },
];

/** Driving HUD: speed + nitro readouts and a controls cheat-sheet. */
export function GameHUD() {
  return (
    <>
      {/* Speed + nitro cluster (bottom-right) */}
      <div className="absolute bottom-4 right-4 flex flex-col gap-2 items-end">
        <Speedometer />
        <NitroMeter />
      </div>

      {/* Controls hint (bottom-left) */}
      <div className="absolute bottom-4 left-4 glass-panel-dark px-4 py-3 rounded-lg border border-white/10">
        <p className="font-mono text-[10px] uppercase tracking-widest text-white/40 mb-2">
          Controls
        </p>
        <div className="grid grid-cols-[auto_auto] gap-x-3 gap-y-1">
          {CONTROLS.map((c) => (
            <div key={c.keys} className="contents">
              <span className="font-mono text-[11px] text-[#00e5ff] tracking-wider">
                {c.keys}
              </span>
              <span className="font-mono text-[11px] text-white/50 tracking-wide">
                {c.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
