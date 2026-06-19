import { create } from "zustand";

interface TelemetryState {
  /** Forward speed magnitude in metres/second. */
  speed: number;
  /** Remaining nitro, 0–100. */
  nitro: number;
  boosting: boolean;
  drifting: boolean;
  set: (
    t: Partial<Pick<TelemetryState, "speed" | "nitro" | "boosting" | "drifting">>,
  ) => void;
}

/**
 * Lightweight HUD telemetry. Written from inside the R3F frame loop (throttled)
 * and read by the DOM HUD which lives outside the <Canvas>.
 */
export const useTelemetry = create<TelemetryState>((set) => ({
  speed: 0,
  nitro: 100,
  boosting: false,
  drifting: false,
  set: (t) => set(t),
}));
