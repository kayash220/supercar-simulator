import { useEffect, useState } from "react";
import { useRaceStore, formatTime } from "@/game/race/raceStore";

/** Live race clock driven by its own rAF loop so it never re-renders the world. */
function useRaceClock(): number {
  const [ms, setMs] = useState(0);
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const s = useRaceStore.getState();
      if (s.phase === "racing") setMs(performance.now() - s.startTime);
      else if (s.phase === "finished") setMs(s.finalTime ?? 0);
      else setMs(0);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return ms;
}

/** Top-center race readout: live timer, lap, checkpoint progress, best time. */
export function RaceHUD() {
  const clock = useRaceClock();
  const lap = useRaceStore((s) => s.lap);
  const totalLaps = useRaceStore((s) => s.totalLaps);
  const checkpointsPassed = useRaceStore((s) => s.checkpointsPassed);
  const totalCheckpoints = useRaceStore((s) => s.totalCheckpoints);
  const bestTime = useRaceStore((s) => s.bestTime);

  return (
    <div className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 select-none">
      <div className="flex flex-col items-center rounded-xl border border-cyan-400/30 bg-black/55 px-6 py-3 backdrop-blur-sm">
        <div className="font-mono text-3xl font-bold tracking-wider text-cyan-300 tabular-nums drop-shadow-[0_0_10px_rgba(0,229,255,0.6)]">
          {formatTime(clock)}
        </div>
        <div className="mt-1 flex items-center gap-5 text-xs font-semibold uppercase tracking-widest text-white/80">
          <span>
            Lap <span className="text-cyan-300">{lap}</span>/{totalLaps}
          </span>
          <span>
            CP <span className="text-cyan-300">{checkpointsPassed}</span>/{totalCheckpoints}
          </span>
          <span className="text-fuchsia-300/90">Best {formatTime(bestTime)}</span>
        </div>
      </div>
    </div>
  );
}
