import { useRaceStore } from "@/game/race/raceStore";

/** Full-screen 3·2·1·GO overlay shown only during the countdown phase. */
export function Countdown() {
  const phase = useRaceStore((s) => s.phase);
  const countdown = useRaceStore((s) => s.countdown);

  if (phase !== "countdown") return null;

  const isGo = countdown === 0;
  const label = isGo ? "GO" : String(countdown);

  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
      <div
        key={label}
        className={`animate-[countdownPop_0.6s_ease-out] font-mono font-black tracking-tighter ${
          isGo
            ? "text-7xl text-green-400 drop-shadow-[0_0_30px_rgba(57,255,20,0.8)]"
            : "text-8xl text-cyan-300 drop-shadow-[0_0_30px_rgba(0,229,255,0.8)]"
        }`}
      >
        {label}
      </div>
      <style>{`
        @keyframes countdownPop {
          0% { transform: scale(0.4); opacity: 0; }
          40% { transform: scale(1.15); opacity: 1; }
          100% { transform: scale(1); opacity: 0.95; }
        }
      `}</style>
    </div>
  );
}
