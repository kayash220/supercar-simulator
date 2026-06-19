import { useMemo } from "react";
import { AiCarController, type AiConfig } from "./AiCarController";

// Three opponents with distinct paces and grid slots. Lanes stay well inside
// the track half-width (9m) so they never clip the barriers.
const BASE_FIELD: AiConfig[] = [
  { id: "ai-1", label: "Vortex RS", color: "#a855f7", baseSpeed: 42, lane: -4.5, startOffset: -2 },
  { id: "ai-2", label: "Storm X", color: "#ffd700", baseSpeed: 39, lane: 4.5, startOffset: -6 },
  { id: "ai-3", label: "Nightfall", color: "#ff2d55", baseSpeed: 37, lane: -2, startOffset: -10 },
];

const FALLBACKS = ["#00e5ff", "#a855f7", "#ffd700", "#ff2d55", "#39ff14"];

/**
 * Spawns the AI opponents. Any opponent sharing the player's chosen colour is
 * swapped to a free fallback so every car on the minimap is distinguishable.
 */
export function AiField({ playerColor }: { playerColor: string }) {
  const field = useMemo(() => {
    const used = new Set([playerColor.toLowerCase()]);
    return BASE_FIELD.map((ai) => {
      let color = ai.color;
      if (used.has(color.toLowerCase())) {
        color = FALLBACKS.find((c) => !used.has(c.toLowerCase())) ?? color;
      }
      used.add(color.toLowerCase());
      return { ...ai, color };
    });
  }, [playerColor]);

  return (
    <>
      {field.map((ai) => (
        <AiCarController key={ai.id} config={ai} />
      ))}
    </>
  );
}
