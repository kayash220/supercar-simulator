import { useTelemetry } from "@/game/core/telemetry";
import { MAX_SPEED, NITRO_MULT } from "@/game/vehicles/vehiclePhysics";

const TOP_KMH = MAX_SPEED * NITRO_MULT * 3.6;

export function Speedometer() {
  const speed = useTelemetry((s) => s.speed);
  const boosting = useTelemetry((s) => s.boosting);
  const drifting = useTelemetry((s) => s.drifting);

  const kmh = Math.round(speed * 3.6);
  const ratio = Math.min(kmh / TOP_KMH, 1);

  return (
    <div className="glass-panel-dark px-5 py-3 rounded-lg border border-white/10 min-w-[160px]">
      <div className="flex items-end justify-between gap-3">
        <span
          className="font-mono font-black tabular-nums leading-none"
          style={{
            fontSize: "2.75rem",
            color: boosting ? "#39ff14" : "#00e5ff",
            textShadow: boosting
              ? "0 0 16px rgba(57,255,20,0.6)"
              : "0 0 12px rgba(0,229,255,0.5)",
          }}
        >
          {kmh}
        </span>
        <span className="font-mono text-xs uppercase tracking-widest text-white/40 mb-1.5">
          km/h
        </span>
      </div>

      {/* Speed bar */}
      <div className="mt-2 h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-[width] duration-75"
          style={{
            width: `${ratio * 100}%`,
            background: boosting
              ? "linear-gradient(90deg,#39ff14,#00e5ff)"
              : "linear-gradient(90deg,#00e5ff,#a855f7)",
          }}
        />
      </div>

      {/* Status chips */}
      <div className="mt-2 flex items-center gap-2 h-4">
        {boosting && (
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#39ff14]">
            ▲ Boost
          </span>
        )}
        {drifting && (
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#ffd700]">
            ✦ Drift
          </span>
        )}
      </div>
    </div>
  );
}
