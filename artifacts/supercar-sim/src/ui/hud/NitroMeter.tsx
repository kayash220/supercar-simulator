import { useTelemetry } from "@/game/core/telemetry";

export function NitroMeter() {
  const nitro = useTelemetry((s) => s.nitro);
  const boosting = useTelemetry((s) => s.boosting);

  return (
    <div className="glass-panel-dark px-5 py-3 rounded-lg border border-white/10 min-w-[160px]">
      <div className="flex items-center justify-between mb-1.5">
        <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">
          Nitro
        </span>
        <span
          className="font-mono text-xs tabular-nums"
          style={{ color: boosting ? "#39ff14" : "#a855f7" }}
        >
          {Math.round(nitro)}%
        </span>
      </div>

      <div className="h-2.5 w-full bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-[width] duration-75"
          style={{
            width: `${nitro}%`,
            background: boosting
              ? "linear-gradient(90deg,#39ff14,#a8ff60)"
              : "linear-gradient(90deg,#a855f7,#00e5ff)",
            boxShadow: boosting ? "0 0 10px rgba(57,255,20,0.6)" : "none",
          }}
        />
      </div>
    </div>
  );
}
