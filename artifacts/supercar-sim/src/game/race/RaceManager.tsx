import { useEffect } from "react";
import { useRaceStore } from "./raceStore";
import { resetField } from "./racers";

/**
 * Non-visual controller that owns race lifecycle timing. On mount (and whenever
 * the race is restarted) it runs the 3·2·1·GO countdown, then flips the race
 * into the racing phase. Lives in the DOM tree (outside the Canvas).
 */
export function RaceManager() {
  // Start a fresh race every time the game screen mounts.
  useEffect(() => {
    useRaceStore.getState().restart();
  }, []);

  const raceId = useRaceStore((s) => s.raceId);

  useEffect(() => {
    resetField(); // clear finishing places from the previous race
    const { setCountdown, beginRace } = useRaceStore.getState();
    setCountdown(3);
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setCountdown(2), 1000),
      setTimeout(() => setCountdown(1), 2000),
      setTimeout(() => setCountdown(0), 3000), // GO
      setTimeout(() => beginRace(), 3800),
    ];
    return () => timers.forEach(clearTimeout);
  }, [raceId]);

  return null;
}
