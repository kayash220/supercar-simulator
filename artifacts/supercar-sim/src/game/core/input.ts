import { useEffect, useRef } from "react";

/** Discrete driving intent, updated directly from keyboard events. */
export interface DrivingInput {
  throttle: boolean;
  brake: boolean;
  left: boolean;
  right: boolean;
  handbrake: boolean;
  nitro: boolean;
  reset: boolean;
}

export function createDrivingInput(): DrivingInput {
  return {
    throttle: false,
    brake: false,
    left: false,
    right: false,
    handbrake: false,
    nitro: false,
    reset: false,
  };
}

const KEY_MAP: Record<string, keyof DrivingInput> = {
  w: "throttle",
  arrowup: "throttle",
  s: "brake",
  arrowdown: "brake",
  a: "left",
  arrowleft: "left",
  d: "right",
  arrowright: "right",
  " ": "handbrake",
  shift: "nitro",
  r: "reset",
};

// Keys whose default browser behavior (page scroll) we want to suppress in-game.
const PREVENT_DEFAULT = new Set(["arrowup", "arrowdown", "arrowleft", "arrowright", " "]);

/**
 * Subscribes to keyboard events and returns a stable ref holding live driving
 * input. Using a ref (not state) keeps per-frame physics reads allocation-free
 * and avoids re-rendering React on every keypress.
 */
export function useDrivingControls() {
  const input = useRef<DrivingInput>(createDrivingInput());

  useEffect(() => {
    const handleDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const action = KEY_MAP[key];
      if (!action) return;
      if (PREVENT_DEFAULT.has(key)) e.preventDefault();
      input.current[action] = true;
    };

    const handleUp = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const action = KEY_MAP[key];
      if (!action) return;
      input.current[action] = false;
    };

    // Releasing focus should release all keys so the car doesn't run away.
    const handleBlur = () => {
      input.current = createDrivingInput();
    };

    window.addEventListener("keydown", handleDown);
    window.addEventListener("keyup", handleUp);
    window.addEventListener("blur", handleBlur);
    return () => {
      window.removeEventListener("keydown", handleDown);
      window.removeEventListener("keyup", handleUp);
      window.removeEventListener("blur", handleBlur);
    };
  }, []);

  return input;
}
