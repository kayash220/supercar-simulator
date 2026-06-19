import { useEffect, useRef, useState } from "react";
import { useRaceStore } from "@/game/race/raceStore";

interface Toast {
  id: number;
  title: string;
  sub: string;
  tone: "cyan" | "green" | "gold";
}

const TONE: Record<Toast["tone"], string> = {
  cyan: "text-cyan-300 drop-shadow-[0_0_16px_rgba(0,229,255,0.7)]",
  green: "text-green-400 drop-shadow-[0_0_16px_rgba(57,255,20,0.7)]",
  gold: "text-yellow-300 drop-shadow-[0_0_16px_rgba(255,215,0,0.7)]",
};

/**
 * Transient race notifications: a flash when a checkpoint is passed, a banner
 * when a lap is completed, and a "final lap" call-out. Watches the race store
 * and auto-clears each toast after a short delay.
 */
export function RaceFeedback() {
  const checkpointsPassed = useRaceStore((s) => s.checkpointsPassed);
  const totalCheckpoints = useRaceStore((s) => s.totalCheckpoints);
  const lap = useRaceStore((s) => s.lap);
  const totalLaps = useRaceStore((s) => s.totalLaps);
  const phase = useRaceStore((s) => s.phase);

  const [toast, setToast] = useState<Toast | null>(null);
  const nextId = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = (t: Omit<Toast, "id">) => {
    if (timer.current) clearTimeout(timer.current);
    const id = ++nextId.current;
    setToast({ ...t, id });
    timer.current = setTimeout(() => {
      setToast((cur) => (cur && cur.id === id ? null : cur));
    }, 1400);
  };

  // Checkpoint passed.
  useEffect(() => {
    if (phase === "racing" && checkpointsPassed > 0) {
      show({
        title: "CHECKPOINT",
        sub: `${checkpointsPassed} / ${totalCheckpoints}`,
        tone: "cyan",
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkpointsPassed]);

  // Lap completed (lap counter advances past 1).
  useEffect(() => {
    if (phase === "racing" && lap > 1) {
      const isFinal = lap === totalLaps;
      show({
        title: isFinal ? "FINAL LAP" : "LAP COMPLETE",
        sub: `Lap ${lap} / ${totalLaps}`,
        tone: isFinal ? "gold" : "green",
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lap]);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  if (!toast) return null;

  return (
    <div className="pointer-events-none absolute left-1/2 top-[28%] -translate-x-1/2 select-none">
      <div
        key={toast.id}
        className="flex animate-[feedbackPop_0.5s_ease-out] flex-col items-center text-center"
      >
        <div className={`font-mono text-4xl font-black tracking-widest ${TONE[toast.tone]}`}>
          {toast.title}
        </div>
        <div className="mt-1 font-mono text-sm font-semibold uppercase tracking-[0.3em] text-white/70">
          {toast.sub}
        </div>
      </div>
      <style>{`
        @keyframes feedbackPop {
          0% { transform: scale(0.6) translateY(8px); opacity: 0; }
          45% { transform: scale(1.08) translateY(0); opacity: 1; }
          100% { transform: scale(1) translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
