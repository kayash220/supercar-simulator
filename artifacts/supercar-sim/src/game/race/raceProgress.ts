import { GATES, GATE_COUNT, HALF_WIDTH } from "../track/trackData";

/**
 * Tracks which gate the car must cross next and detects crossings via a sign
 * change of the along-tangent distance to that single active gate. Watching only
 * the active gate enforces "pass checkpoints in order" for free, and the plane
 * crossing test is reliable at any speed or lateral offset.
 */
export interface GateTracker {
  nextGate: number;
  prevD: number;
}

export type GateEvent = "none" | "checkpoint" | "lap";

export function createGateTracker(): GateTracker {
  // The car begins behind the start line, so the first target is checkpoint 1.
  return { nextGate: 1, prevD: -1 };
}

function distanceTo(gateIndex: number, posX: number, posZ: number): number {
  const g = GATES[gateIndex];
  return (posX - g.x) * g.tx + (posZ - g.z) * g.tz;
}

/** Re-seed prevD after a teleport (reset/restart) so it can't fire a false crossing. */
export function resyncTracker(t: GateTracker, posX: number, posZ: number): void {
  t.prevD = distanceTo(t.nextGate, posX, posZ);
}

export function updateGateTracker(t: GateTracker, posX: number, posZ: number): GateEvent {
  const g = GATES[t.nextGate];
  const d = (posX - g.x) * g.tx + (posZ - g.z) * g.tz;
  const lateral = Math.abs((posX - g.x) * g.nx + (posZ - g.z) * g.nz);

  if (t.prevD < 0 && d >= 0 && lateral <= HALF_WIDTH + 1.5) {
    const wasFinish = t.nextGate === 0;
    t.nextGate = (t.nextGate + 1) % GATE_COUNT;
    t.prevD = distanceTo(t.nextGate, posX, posZ);
    return wasFinish ? "lap" : "checkpoint";
  }

  t.prevD = d;
  return "none";
}
