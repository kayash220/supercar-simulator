import { useEffect, useState } from "react";
import { rankOf, racerCount } from "@/game/race/racers";

const PLACE_COLOR: Record<number, string> = {
  1: "#ffd700", // gold
  2: "#cfd8dc", // silver
  3: "#cd7f32", // bronze
};

/**
 * Live race position (e.g. "P1 / 4"). Polls the racer registry on its own rAF
 * loop and only re-renders when the placing actually changes, so it stays cheap.
 */
export function PositionIndicator() {
  const [pos, setPos] = useState(1);
  const [total, setTotal] = useState(1);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const p = rankOf("player");
      const t = racerCount();
      if (p > 0) setPos((prev) => (prev === p ? prev : p));
      if (t > 0) setTotal((prev) => (prev === t ? prev : t));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const color = PLACE_COLOR[pos] ?? "#00e5ff";

  return (
    <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 select-none">
      <div className="flex flex-col items-center rounded-xl border border-white/15 bg-black/55 px-4 py-3 backdrop-blur-sm">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.3em] text-white/40">
          Pos
        </span>
        <span
          className="font-mono text-5xl font-black leading-none drop-shadow-[0_0_12px_currentColor]"
          style={{ color }}
        >
          {pos}
        </span>
        <span className="mt-1 font-mono text-xs font-semibold tracking-widest text-white/50">
          / {total}
        </span>
      </div>
    </div>
  );
}
