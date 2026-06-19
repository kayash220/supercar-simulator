/**
 * Pure circuit geometry + path math (no Three.js, no React).
 *
 * The track is a closed rounded-rectangle loop defined by a centerline polyline.
 * Everything else — road mesh, barriers, collision, checkpoints — is derived
 * from this single centerline so curves and straights are handled uniformly.
 */

export interface Vec2 {
  x: number;
  z: number;
}

export interface Gate {
  x: number;
  z: number;
  tx: number; // unit tangent (forward driving direction)
  tz: number;
  nx: number; // unit normal (across the track)
  nz: number;
}

// Movable = the subset of VehicleState the collision solver touches. Declared
// structurally here to avoid a circular import with vehiclePhysics.
interface Movable {
  posX: number;
  posZ: number;
  velX: number;
  velZ: number;
}

export const TRACK_WIDTH = 18;
export const HALF_WIDTH = TRACK_WIDTH / 2;
export const COLLISION_HALF = HALF_WIDTH - 1; // car center stops just shy of walls

// Rounded-rectangle parameters (straight half-extents + corner radius).
export const TRACK_EX = 60;
export const TRACK_EZ = 90;
export const CORNER_R = 34;

export const GATE_COUNT = 4; // gate 0 = start/finish, gates 1..3 = checkpoints
export const TOTAL_CHECKPOINTS = GATE_COUNT - 1;
export const TOTAL_LAPS = 2;

function buildCenterline(): Vec2[] {
  const a = TRACK_EX;
  const b = TRACK_EZ;
  const r = CORNER_R;
  const spacing = 5;
  const A = a - r;
  const B = b - r;
  const pts: Vec2[] = [];

  const straight = (x0: number, z0: number, x1: number, z1: number) => {
    const len = Math.hypot(x1 - x0, z1 - z0);
    const count = Math.max(1, Math.round(len / spacing));
    for (let i = 0; i < count; i++) {
      const t = i / count;
      pts.push({ x: x0 + (x1 - x0) * t, z: z0 + (z1 - z0) * t });
    }
  };

  const arc = (cx: number, cz: number, a0: number, a1: number) => {
    const len = r * Math.abs(a1 - a0);
    const count = Math.max(1, Math.round(len / spacing));
    for (let i = 0; i < count; i++) {
      const t = i / count;
      const ang = a0 + (a1 - a0) * t;
      pts.push({ x: cx + r * Math.cos(ang), z: cz + r * Math.sin(ang) });
    }
  };

  // Counter-clockwise loop (consistent tangent direction).
  straight(a, -B, a, B);
  arc(A, B, 0, Math.PI / 2);
  straight(A, b, -A, b);
  arc(-A, B, Math.PI / 2, Math.PI);
  straight(-a, B, -a, -B);
  arc(-A, -B, Math.PI, 1.5 * Math.PI);
  straight(-A, -b, A, -b);
  arc(A, -B, 1.5 * Math.PI, 2 * Math.PI);

  return pts;
}

export const CENTERLINE: Vec2[] = buildCenterline();
const N = CENTERLINE.length;

/** Smooth per-point normals (central difference) for building the road ribbon. */
export const POINT_NORMALS: Vec2[] = CENTERLINE.map((_, i) => {
  const prev = CENTERLINE[(i - 1 + N) % N];
  const next = CENTERLINE[(i + 1) % N];
  let tx = next.x - prev.x;
  let tz = next.z - prev.z;
  const len = Math.hypot(tx, tz) || 1;
  tx /= len;
  tz /= len;
  return { x: -tz, z: tx };
});

interface Segment {
  ax: number;
  az: number;
  dx: number;
  dz: number;
  len: number;
  nx: number;
  nz: number;
}

const SEGMENTS: Segment[] = CENTERLINE.map((p, i) => {
  const q = CENTERLINE[(i + 1) % N];
  const dx = q.x - p.x;
  const dz = q.z - p.z;
  const len = Math.hypot(dx, dz) || 1;
  return { ax: p.x, az: p.z, dx: dx / len, dz: dz / len, len, nx: -dz / len, nz: dx / len };
});

// Cumulative arc length at the START of each segment, plus total loop length.
// Used to convert a world position into a 0..TRACK_LENGTH "distance around the
// circuit" value (for AI pacing, the minimap, and position ranking).
const CUMULATIVE: number[] = new Array(SEGMENTS.length);
export const TRACK_LENGTH: number = (() => {
  let acc = 0;
  for (let i = 0; i < SEGMENTS.length; i++) {
    CUMULATIVE[i] = acc;
    acc += SEGMENTS[i].len;
  }
  return acc;
})();

export const GATES: Gate[] = Array.from({ length: GATE_COUNT }, (_, k) => {
  const idx = Math.round((k / GATE_COUNT) * N) % N;
  const s = SEGMENTS[idx];
  const p = CENTERLINE[idx];
  return { x: p.x, z: p.z, tx: s.dx, tz: s.dz, nx: s.nx, nz: s.nz };
});

// Start the car a few metres behind the start/finish line, facing the circuit.
const BACKOFF = 7;
export const START_X = GATES[0].x - GATES[0].tx * BACKOFF;
export const START_Z = GATES[0].z - GATES[0].tz * BACKOFF;
export const START_HEADING = Math.atan2(GATES[0].tx, GATES[0].tz);

interface NearestResult {
  cx: number;
  cz: number;
  nx: number;
  nz: number;
}

const nearest: NearestResult = { cx: 0, cz: 0, nx: 0, nz: 0 };

/** Closest point on the centerline to (px,pz), with that segment's normal. */
function nearestOnPath(px: number, pz: number): NearestResult {
  let bestD2 = Infinity;
  for (let i = 0; i < SEGMENTS.length; i++) {
    const s = SEGMENTS[i];
    let t = (px - s.ax) * s.dx + (pz - s.az) * s.dz;
    if (t < 0) t = 0;
    else if (t > s.len) t = s.len;
    const cx = s.ax + s.dx * t;
    const cz = s.az + s.dz * t;
    const ddx = px - cx;
    const ddz = pz - cz;
    const d2 = ddx * ddx + ddz * ddz;
    if (d2 < bestD2) {
      bestD2 = d2;
      nearest.cx = cx;
      nearest.cz = cz;
      nearest.nx = s.nx;
      nearest.nz = s.nz;
    }
  }
  return nearest;
}

/**
 * Keeps the car on the asphalt. If it strays past the wall line, it is pushed
 * back, its outward velocity is removed, and the remaining (sliding) velocity is
 * scrubbed — so barriers feel solid instead of teleporting the car.
 */
export function constrainToTrack(m: Movable): void {
  const n = nearestOnPath(m.posX, m.posZ);
  const lateral = (m.posX - n.cx) * n.nx + (m.posZ - n.cz) * n.nz;
  if (Math.abs(lateral) > COLLISION_HALF) {
    const s = Math.sign(lateral);
    m.posX = n.cx + n.nx * COLLISION_HALF * s;
    m.posZ = n.cz + n.nz * COLLISION_HALF * s;
    const vn = m.velX * n.nx + m.velZ * n.nz;
    m.velX -= vn * n.nx;
    m.velZ -= vn * n.nz;
    m.velX *= 0.9;
    m.velZ *= 0.9;
  }
}

/**
 * Projects a world position onto the centerline and returns how far around the
 * loop that nearest point is, as an arc length in [0, TRACK_LENGTH). This is the
 * shared "distance around the circuit" used for position ranking.
 */
export function projectProgress(px: number, pz: number): number {
  let bestD2 = Infinity;
  let bestProg = 0;
  for (let i = 0; i < SEGMENTS.length; i++) {
    const s = SEGMENTS[i];
    let t = (px - s.ax) * s.dx + (pz - s.az) * s.dz;
    if (t < 0) t = 0;
    else if (t > s.len) t = s.len;
    const cx = s.ax + s.dx * t;
    const cz = s.az + s.dz * t;
    const ddx = px - cx;
    const ddz = pz - cz;
    const d2 = ddx * ddx + ddz * ddz;
    if (d2 < bestD2) {
      bestD2 = d2;
      bestProg = CUMULATIVE[i] + t;
    }
  }
  return bestProg;
}

export interface PathSample {
  x: number;
  z: number;
  tx: number; // unit tangent (forward)
  tz: number;
  nx: number; // unit normal (across track)
  nz: number;
}

/**
 * Fills `out` with the centerline point, tangent, and normal at arc length `s`
 * (wrapped into the loop). Writes into a caller-supplied object so the per-frame
 * AI path-following stays allocation-free.
 */
export function samplePath(s: number, out: PathSample): PathSample {
  let sm = s % TRACK_LENGTH;
  if (sm < 0) sm += TRACK_LENGTH;
  let idx = SEGMENTS.length - 1;
  for (let k = 0; k < SEGMENTS.length; k++) {
    const start = CUMULATIVE[k];
    if (sm >= start && sm < start + SEGMENTS[k].len) {
      idx = k;
      break;
    }
  }
  const seg = SEGMENTS[idx];
  const t = sm - CUMULATIVE[idx];
  out.x = seg.ax + seg.dx * t;
  out.z = seg.az + seg.dz * t;
  out.tx = seg.dx;
  out.tz = seg.dz;
  out.nx = seg.nx;
  out.nz = seg.nz;
  return out;
}

// Arc length of the grid start position (a touch before the start/finish line).
// AI cars and the player share this baseline so their progress is comparable.
export const START_ALONG = projectProgress(START_X, START_Z);
