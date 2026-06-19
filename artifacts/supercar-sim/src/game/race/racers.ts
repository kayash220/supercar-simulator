/**
 * A tiny, non-reactive registry of every car in the current race (the player
 * plus the AI field). Controllers write their live progress + world position
 * here each frame; the HUD (position indicator, minimap) reads it via its own
 * rAF loop. Kept out of zustand on purpose so per-frame updates never trigger
 * React re-renders.
 *
 * `progress` is a shared cumulative arc-length odometer (see trackData): higher
 * means further around the circuit, and it is directly comparable between the
 * player and the AI because they share the same start baseline.
 */
export interface RacerState {
  id: string;
  label: string;
  color: string;
  isPlayer: boolean;
  progress: number;
  x: number;
  z: number;
  finished: boolean;
  finishRank: number; // 0 until finished, then 1-based finishing order
}

const field = new Map<string, RacerState>();
let finishCounter = 0;

export function registerRacer(info: {
  id: string;
  label: string;
  color: string;
  isPlayer: boolean;
}): void {
  field.set(info.id, {
    ...info,
    progress: 0,
    x: 0,
    z: 0,
    finished: false,
    finishRank: 0,
  });
}

export function removeRacer(id: string): void {
  field.delete(id);
}

export function updateRacer(id: string, progress: number, x: number, z: number): void {
  const r = field.get(id);
  if (!r) return;
  r.progress = progress;
  r.x = x;
  r.z = z;
}

/** Mark a racer as finished and assign it the next finishing place. */
export function markFinished(id: string): number {
  const r = field.get(id);
  if (!r) return 0;
  if (!r.finished) {
    r.finished = true;
    r.finishRank = ++finishCounter;
  }
  return r.finishRank;
}

/** Clear finishing state for a fresh race (called on restart). */
export function resetField(): void {
  finishCounter = 0;
  for (const r of field.values()) {
    r.finished = false;
    r.finishRank = 0;
  }
}

export function racerCount(): number {
  return field.size;
}

function compare(a: RacerState, b: RacerState): number {
  if (a.finished && b.finished) return a.finishRank - b.finishRank;
  if (a.finished) return -1; // finished cars rank ahead of still-racing ones
  if (b.finished) return 1;
  return b.progress - a.progress; // more distance covered = further ahead
}

/** Snapshot of the field ordered from 1st place to last. */
export function getStandings(): RacerState[] {
  return [...field.values()].sort(compare);
}

/** Current 1-based race position of a given racer (0 if unknown). */
export function rankOf(id: string): number {
  const target = field.get(id);
  if (!target) return 0;
  let rank = 1;
  for (const r of field.values()) {
    if (r.id !== id && compare(r, target) < 0) rank++;
  }
  return rank;
}
