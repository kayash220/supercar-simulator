import { create } from "zustand";
import { TOTAL_LAPS, TOTAL_CHECKPOINTS } from "../track/trackData";

const BEST_KEY = "supercarSim.bestTimeMs";

function loadBest(): number | null {
  try {
    const v = localStorage.getItem(BEST_KEY);
    if (!v) return null;
    const n = Number(v);
    return Number.isFinite(n) && n > 0 ? n : null;
  } catch {
    return null;
  }
}

function saveBest(ms: number): void {
  try {
    localStorage.setItem(BEST_KEY, String(ms));
  } catch {
    /* ignore storage failures (private mode, etc.) */
  }
}

export type RacePhase = "countdown" | "racing" | "finished";

interface RaceStore {
  raceId: number; // bumped on each (re)start so the frame loop + countdown re-init
  phase: RacePhase;
  countdown: number; // 3 · 2 · 1 · 0 (=GO)
  lap: number; // 1-based
  totalLaps: number;
  checkpointsPassed: number; // this lap
  totalCheckpoints: number;
  startTime: number; // performance.now() at GO
  finalTime: number | null;
  bestTime: number | null;
  isNewBest: boolean;
  finalPosition: number | null; // finishing place (1-based)
  totalRacers: number; // field size at finish

  setCountdown: (n: number) => void;
  beginRace: () => void;
  passCheckpoint: () => void;
  completeLap: () => void;
  setFinalPosition: (position: number, total: number) => void;
  restart: () => void;
}

export const useRaceStore = create<RaceStore>((set, get) => ({
  raceId: 0,
  phase: "countdown",
  countdown: 3,
  lap: 1,
  totalLaps: TOTAL_LAPS,
  checkpointsPassed: 0,
  totalCheckpoints: TOTAL_CHECKPOINTS,
  startTime: 0,
  finalTime: null,
  bestTime: loadBest(),
  isNewBest: false,
  finalPosition: null,
  totalRacers: 1,

  setCountdown: (n) => set({ countdown: n }),

  beginRace: () => set({ phase: "racing", startTime: performance.now(), finalTime: null }),

  passCheckpoint: () =>
    set((s) => ({ checkpointsPassed: Math.min(s.checkpointsPassed + 1, s.totalCheckpoints) })),

  completeLap: () => {
    const s = get();
    if (s.lap < s.totalLaps) {
      set({ lap: s.lap + 1, checkpointsPassed: 0 });
      return;
    }
    const finalTime = performance.now() - s.startTime;
    let best = s.bestTime;
    let isNewBest = false;
    if (best === null || finalTime < best) {
      best = finalTime;
      isNewBest = true;
      saveBest(finalTime);
    }
    set({
      phase: "finished",
      finalTime,
      bestTime: best,
      isNewBest,
      checkpointsPassed: s.totalCheckpoints,
    });
  },

  setFinalPosition: (position, total) => set({ finalPosition: position, totalRacers: total }),

  restart: () =>
    set((s) => ({
      raceId: s.raceId + 1,
      phase: "countdown",
      countdown: 3,
      lap: 1,
      checkpointsPassed: 0,
      startTime: 0,
      finalTime: null,
      isNewBest: false,
      finalPosition: null,
    })),
}));

export function formatTime(ms: number | null): string {
  if (ms === null) return "--:--.---";
  const total = Math.max(0, ms);
  const m = Math.floor(total / 60000);
  const s = Math.floor((total % 60000) / 1000);
  const millis = Math.floor(total % 1000);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}.${String(millis).padStart(3, "0")}`;
}
