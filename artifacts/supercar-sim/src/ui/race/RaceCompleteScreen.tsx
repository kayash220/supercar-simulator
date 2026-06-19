import { useRaceStore, formatTime } from "@/game/race/raceStore";
import { useGameStore } from "@/store/useGameStore";

/** Results overlay shown when the race is finished. */
export function RaceCompleteScreen() {
  const phase = useRaceStore((s) => s.phase);
  const finalTime = useRaceStore((s) => s.finalTime);
  const bestTime = useRaceStore((s) => s.bestTime);
  const isNewBest = useRaceStore((s) => s.isNewBest);
  const restart = useRaceStore((s) => s.restart);
  const setScreen = useGameStore((s) => s.setScreen);

  if (phase !== "finished") return null;

  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="w-[90%] max-w-md rounded-2xl border border-cyan-400/30 bg-gradient-to-b from-[#10101c]/95 to-[#070710]/95 p-8 text-center shadow-[0_0_40px_rgba(0,229,255,0.25)]">
        <h2 className="text-3xl font-black uppercase tracking-widest text-cyan-300 drop-shadow-[0_0_12px_rgba(0,229,255,0.6)]">
          Race Complete
        </h2>

        {isNewBest && (
          <div className="mt-3 inline-block rounded-full border border-green-400/50 bg-green-400/10 px-4 py-1 text-sm font-bold uppercase tracking-widest text-green-300 animate-pulse">
            New Best Time!
          </div>
        )}

        <div className="mt-6 space-y-3">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-white/50">
              Final Time
            </div>
            <div className="font-mono text-4xl font-bold tabular-nums text-white">
              {formatTime(finalTime)}
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-white/50">
              Best Time
            </div>
            <div className="font-mono text-2xl font-semibold tabular-nums text-fuchsia-300">
              {formatTime(bestTime)}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3">
          <button
            onClick={restart}
            className="w-full rounded-lg bg-cyan-400 px-6 py-3 font-bold uppercase tracking-widest text-black transition hover:bg-cyan-300"
          >
            Restart Race
          </button>
          <button
            onClick={() => setScreen("menu")}
            className="w-full rounded-lg border border-white/20 bg-white/5 px-6 py-3 font-bold uppercase tracking-widest text-white/80 transition hover:bg-white/10"
          >
            Back to Menu
          </button>
        </div>
      </div>
    </div>
  );
}
