import { useEffect, useMemo, useState } from "react";
import { CENTERLINE } from "@/game/track/trackData";
import { getStandings } from "@/game/race/racers";

const SIZE = 132; // svg viewBox (square)
const PAD = 12;

/** Maps circuit world bounds into the square minimap viewBox. */
function useProjector() {
  return useMemo(() => {
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    for (const p of CENTERLINE) {
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.z < minZ) minZ = p.z;
      if (p.z > maxZ) maxZ = p.z;
    }
    const span = Math.max(maxX - minX, maxZ - minZ) || 1;
    const inner = SIZE - PAD * 2;
    const offX = (span - (maxX - minX)) / 2;
    const offZ = (span - (maxZ - minZ)) / 2;
    const toX = (x: number) => PAD + ((x - minX + offX) / span) * inner;
    const toY = (z: number) => PAD + ((z - minZ + offZ) / span) * inner;
    return { toX, toY };
  }, []);
}

interface Dot {
  id: string;
  color: string;
  isPlayer: boolean;
  cx: number;
  cy: number;
}

/** Top-down circuit map with a live dot for every car. */
export function Minimap() {
  const { toX, toY } = useProjector();

  const trackPath = useMemo(() => {
    if (CENTERLINE.length === 0) return "";
    const d = CENTERLINE.map(
      (p, i) => `${i === 0 ? "M" : "L"}${toX(p.x).toFixed(1)} ${toY(p.z).toFixed(1)}`,
    ).join(" ");
    return `${d} Z`;
  }, [toX, toY]);

  const [dots, setDots] = useState<Dot[]>([]);

  useEffect(() => {
    let raf = 0;
    let frame = 0;
    const tick = () => {
      // ~20Hz is plenty for blips and keeps React churn low.
      if (frame++ % 3 === 0) {
        setDots(
          getStandings().map((r) => ({
            id: r.id,
            color: r.color,
            isPlayer: r.isPlayer,
            cx: toX(r.x),
            cy: toY(r.z),
          })),
        );
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [toX, toY]);

  return (
    <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 select-none">
      <div className="rounded-xl border border-white/15 bg-black/55 p-2 backdrop-blur-sm">
        <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
          <path
            d={trackPath}
            fill="none"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth={6}
            strokeLinejoin="round"
          />
          <path
            d={trackPath}
            fill="none"
            stroke="rgba(0,229,255,0.5)"
            strokeWidth={1.5}
            strokeLinejoin="round"
          />
          {dots.map((d) => (
            <g key={d.id}>
              {d.isPlayer && (
                <circle cx={d.cx} cy={d.cy} r={6} fill="none" stroke="#fff" strokeWidth={1.5} />
              )}
              <circle
                cx={d.cx}
                cy={d.cy}
                r={d.isPlayer ? 4 : 3}
                fill={d.color}
                stroke="rgba(0,0,0,0.6)"
                strokeWidth={0.8}
              />
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
