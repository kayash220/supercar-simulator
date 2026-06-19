import { useGameStore } from "@/store/useGameStore";
import { GameButton } from "@/components/ui/GameButton";
import { Panel } from "@/components/ui/Panel";

const TRACKS = ["Nürburgring", "Monza", "Spa-Francorchamps", "Suzuka", "Silverstone"];

const MOCK_ENTRIES = [
  { rank: 1, name: "VelocityKing", car: "Phantom GT", time: "1:39.42", country: "DE" },
  { rank: 2, name: "ApexHunter", car: "Nightfall V8", time: "1:40.18", country: "JP" },
  { rank: 3, name: "NeonRacer", car: "Phantom GT", time: "1:41.05", country: "FR" },
  { rank: 4, name: "ThunderSplit", car: "Vortex RS", time: "1:41.88", country: "US" },
  { rank: 5, name: "GridIron_X", car: "Storm X", time: "1:42.34", country: "GB" },
  { rank: 6, name: "RedlinePilot", car: "Phantom GT", time: "1:43.11", country: "IT" },
  { rank: 7, name: "—You—", car: "—", time: "—", country: "—", isPlayer: true },
];

const rankColors: Record<number, string> = {
  1: "#ffd700",
  2: "#c0c0c0",
  3: "#cd7f32",
};

export function LeaderboardScreen() {
  const setScreen = useGameStore((s) => s.setScreen);

  return (
    <div className="relative w-full h-full flex flex-col overflow-hidden bg-background">
      <div className="absolute inset-0 grid-bg" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 50% 0%, rgba(255,215,0,0.04) 0%, transparent 70%)",
        }}
      />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between px-8 py-5 border-b border-white/5">
        <div className="flex items-center gap-4">
          <GameButton variant="ghost" size="sm" onClick={() => setScreen("menu")}>
            ← Menu
          </GameButton>
          <div className="w-px h-5 bg-white/10" />
          <div>
            <h1 className="font-mono text-sm uppercase tracking-[0.25em] neon-text-gold">
              Leaderboard
            </h1>
            <p className="font-mono text-[10px] text-white/30 uppercase tracking-widest">
              Global Rankings — Nürburgring
            </p>
          </div>
        </div>

        {/* Track tabs */}
        <div className="flex items-center gap-1">
          {TRACKS.slice(0, 3).map((track, i) => (
            <button
              key={track}
              className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest border rounded transition-all duration-150"
              style={{
                borderColor: i === 0 ? "rgba(255,215,0,0.4)" : "rgba(255,255,255,0.08)",
                color: i === 0 ? "#ffd700" : "rgba(255,255,255,0.3)",
                background: i === 0 ? "rgba(255,215,0,0.08)" : "transparent",
              }}
            >
              {track.length > 8 ? track.slice(0, 8) + "…" : track}
            </button>
          ))}
        </div>
      </div>

      {/* Body */}
      <div className="relative z-10 flex flex-1 overflow-hidden p-6 gap-5">
        {/* Table */}
        <Panel variant="bordered" neonColor="gold" title="Time Trial Rankings" className="flex-1 overflow-hidden flex flex-col">
          {/* Column headers */}
          <div className="flex items-center px-4 py-2 border-b border-white/5 gap-4">
            <span className="font-mono text-[10px] uppercase tracking-widest text-white/25 w-10 text-center">#</span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-white/25 flex-1">Driver</span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-white/25 w-32">Vehicle</span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-white/25 w-24 text-right">Best Lap</span>
          </div>

          {/* Rows */}
          <div className="flex-1 overflow-y-auto divide-y divide-white/3">
            {MOCK_ENTRIES.map((entry) => (
              <LeaderboardRow key={entry.rank} entry={entry} />
            ))}
          </div>

          {/* Coming soon notice */}
          <div className="border-t border-white/5 px-4 py-3 text-center">
            <span className="font-mono text-[10px] text-white/20 uppercase tracking-widest">
              Live leaderboard available in Milestone 2
            </span>
          </div>
        </Panel>

        {/* Right sidebar */}
        <div className="w-64 shrink-0 flex flex-col gap-4">
          <Panel variant="bordered" neonColor="gold" title="Your Stats">
            <div className="flex flex-col gap-3 pt-1">
              {[
                { label: "Global Rank", value: "—" },
                { label: "Best Lap", value: "—" },
                { label: "Total Races", value: "0" },
                { label: "Win Rate", value: "—" },
              ].map((s) => (
                <div key={s.label} className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-white/30">
                    {s.label}
                  </span>
                  <span className="font-mono text-sm text-white/70">{s.value}</span>
                </div>
              ))}
            </div>
          </Panel>

          <Panel variant="dark" title="Podium" subtitle="Top 3 drivers">
            <div className="flex flex-col gap-2 pt-1">
              {MOCK_ENTRIES.slice(0, 3).map((e) => (
                <div key={e.rank} className="flex items-center gap-2">
                  <span
                    className="font-mono text-xs font-bold w-5"
                    style={{ color: rankColors[e.rank] }}
                  >
                    #{e.rank}
                  </span>
                  <span className="font-mono text-xs text-white/60 flex-1 truncate">
                    {e.name}
                  </span>
                  <span
                    className="font-mono text-xs font-bold"
                    style={{ color: rankColors[e.rank] }}
                  >
                    {e.time}
                  </span>
                </div>
              ))}
            </div>
          </Panel>

          <GameButton variant="ghost" size="sm" fullWidth disabled>
            Submit Time (Soon)
          </GameButton>
        </div>
      </div>
    </div>
  );
}

interface RowEntry {
  rank: number;
  name: string;
  car: string;
  time: string;
  country: string;
  isPlayer?: boolean;
}

function LeaderboardRow({ entry }: { entry: RowEntry }) {
  const isTop3 = entry.rank <= 3;
  return (
    <div
      className="flex items-center gap-4 px-4 py-3 transition-colors duration-100 hover:bg-white/3"
      style={{
        background: entry.isPlayer ? "rgba(0,229,255,0.04)" : undefined,
      }}
    >
      {/* Rank */}
      <div className="w-10 text-center">
        {isTop3 ? (
          <span
            className="font-mono text-sm font-black"
            style={{ color: rankColors[entry.rank] }}
          >
            #{entry.rank}
          </span>
        ) : (
          <span className="font-mono text-xs text-white/30">{entry.rank}</span>
        )}
      </div>

      {/* Driver */}
      <div className="flex-1 flex items-center gap-2">
        <div
          className="w-6 h-6 rounded-full border flex items-center justify-center text-[9px] font-bold font-mono"
          style={{
            borderColor: entry.isPlayer ? "rgba(0,229,255,0.4)" : "rgba(255,255,255,0.1)",
            color: entry.isPlayer ? "#00e5ff" : "rgba(255,255,255,0.4)",
          }}
        >
          {entry.name[0]}
        </div>
        <span
          className="font-mono text-xs uppercase tracking-wider"
          style={{
            color: entry.isPlayer ? "#00e5ff" : "rgba(255,255,255,0.7)",
          }}
        >
          {entry.name}
        </span>
        {entry.isPlayer && (
          <span className="px-1.5 py-0.5 bg-[#00e5ff]/10 border border-[#00e5ff]/30 rounded font-mono text-[8px] uppercase tracking-widest text-[#00e5ff]/70">
            You
          </span>
        )}
      </div>

      {/* Car */}
      <div className="w-32">
        <span className="font-mono text-xs text-white/30 uppercase tracking-widest">
          {entry.car}
        </span>
      </div>

      {/* Time */}
      <div className="w-24 text-right">
        <span
          className="font-mono text-sm font-bold"
          style={{
            color: isTop3 ? rankColors[entry.rank] : "rgba(255,255,255,0.6)",
          }}
        >
          {entry.time}
        </span>
      </div>
    </div>
  );
}
