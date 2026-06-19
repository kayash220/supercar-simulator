import { ROAD_WIDTH, ROAD_LENGTH } from "../world/TestTrack";
import type { DrivingInput } from "../core/input";

/**
 * Lightweight arcade car model — no rigid-body physics. The car is a point with
 * a heading and a world-space velocity. "Grip" pulls the velocity back toward
 * where the car is pointing; lowering grip (handbrake) lets it slide = drift.
 * All values are tuned for fun, not realism.
 */

export const MAX_SPEED = 60; // m/s base top speed (~216 km/h)
export const NITRO_MULT = 1.55; // top-speed + thrust multiplier while boosting

const ENGINE_FORCE = 44; // m/s^2 forward thrust
const BRAKE_FORCE = 65; // m/s^2 when braking against motion
const REVERSE_FORCE = 22; // m/s^2 when accelerating backwards
const COAST_DECEL = 6; // m/s^2 rolling resistance while coasting
const DRAG = 0.7; // linear air drag coefficient
const DRIFT_DRAG = 0.35; // less drag while drifting (keeps slides alive)

const TURN_RATE = 2.5; // rad/s base steering
const STEER_SPEED_FALLOFF = 0.55; // how much steering tightens drop at top speed
const GRIP = 6.5; // lateral grip (higher = sticks to facing)
const DRIFT_GRIP = 1.3; // grip while handbraking

const NITRO_DRAIN = 32; // per second while boosting
const NITRO_REGEN = 13; // per second otherwise
const MAX_NITRO = 100;

const X_LIMIT = ROAD_WIDTH / 2 - 1.2; // keep the car on the asphalt
const Z_LIMIT = ROAD_LENGTH / 2 - 6; // ends of the straight

export const START_X = 0;
export const START_Z = 12;
export const START_HEADING = Math.PI; // face down the long road (-z)

export interface VehicleState {
  posX: number;
  posZ: number;
  heading: number; // yaw, radians
  velX: number;
  velZ: number;
  speed: number; // signed forward speed (m/s), derived for HUD/camera
  nitro: number;
  drifting: boolean;
  boosting: boolean;
  steer: number; // -1..1 visual steering amount
}

export function createVehicleState(): VehicleState {
  return {
    posX: START_X,
    posZ: START_Z,
    heading: START_HEADING,
    velX: 0,
    velZ: 0,
    speed: 0,
    nitro: MAX_NITRO,
    drifting: false,
    boosting: false,
    steer: 0,
  };
}

export function resetVehicle(s: VehicleState): void {
  s.posX = START_X;
  s.posZ = START_Z;
  s.heading = START_HEADING;
  s.velX = 0;
  s.velZ = 0;
  s.speed = 0;
  s.nitro = MAX_NITRO;
  s.drifting = false;
  s.boosting = false;
  s.steer = 0;
}

export function stepVehicle(s: VehicleState, input: DrivingInput, dt: number): void {
  if (input.reset) {
    resetVehicle(s);
    input.reset = false;
    return;
  }

  const fwdX = Math.sin(s.heading);
  const fwdZ = Math.cos(s.heading);
  const speedAlong = s.velX * fwdX + s.velZ * fwdZ;

  // --- Nitro bookkeeping ---
  const wantBoost = input.nitro && input.throttle && s.nitro > 0;
  if (wantBoost) {
    s.nitro = Math.max(0, s.nitro - NITRO_DRAIN * dt);
  } else {
    s.nitro = Math.min(MAX_NITRO, s.nitro + NITRO_REGEN * dt);
  }
  s.boosting = wantBoost;

  // --- Engine / brakes (act along the facing direction) ---
  let force = 0;
  if (input.throttle) force += ENGINE_FORCE * (wantBoost ? NITRO_MULT : 1);
  if (input.brake) force -= speedAlong > 0.6 ? BRAKE_FORCE : REVERSE_FORCE;
  s.velX += fwdX * force * dt;
  s.velZ += fwdZ * force * dt;

  // --- Coasting rolling resistance ---
  if (!input.throttle && !input.brake) {
    const sp = Math.hypot(s.velX, s.velZ);
    if (sp > 0.001) {
      const f = Math.max(0, sp - COAST_DECEL * dt) / sp;
      s.velX *= f;
      s.velZ *= f;
    }
  }

  // --- Drift + drag ---
  s.drifting = input.handbrake && Math.abs(speedAlong) > 4;
  const drag = s.drifting ? DRIFT_DRAG : DRAG;
  s.velX -= s.velX * drag * dt;
  s.velZ -= s.velZ * drag * dt;

  // --- Steering (speed-sensitive, direction-aware) ---
  const steerInput = (input.left ? 1 : 0) - (input.right ? 1 : 0);
  const speedRatio = Math.min(Math.abs(speedAlong) / MAX_SPEED, 1);
  const steerReduction = 1 - STEER_SPEED_FALLOFF * speedRatio;
  const moveFactor = Math.min(Math.abs(speedAlong) / 6, 1); // no turning when parked
  const dir = speedAlong >= 0 ? 1 : -1; // steer inverts in reverse
  const driftBonus = s.drifting ? 1.5 : 1;
  s.heading += steerInput * TURN_RATE * steerReduction * moveFactor * dir * driftBonus * dt;
  s.steer = steerInput * steerReduction;

  // --- Lateral grip: pull velocity toward the new facing ---
  const nFwdX = Math.sin(s.heading);
  const nFwdZ = Math.cos(s.heading);
  const along = s.velX * nFwdX + s.velZ * nFwdZ;
  const latX = s.velX - nFwdX * along;
  const latZ = s.velZ - nFwdZ * along;
  const grip = s.drifting ? DRIFT_GRIP : GRIP;
  const latFactor = Math.max(0, 1 - grip * dt);
  s.velX = nFwdX * along + latX * latFactor;
  s.velZ = nFwdZ * along + latZ * latFactor;

  // --- Clamp top speed ---
  const sp = Math.hypot(s.velX, s.velZ);
  const maxSp = MAX_SPEED * (s.boosting ? NITRO_MULT : 1);
  if (sp > maxSp) {
    const k = maxSp / sp;
    s.velX *= k;
    s.velZ *= k;
  }

  // --- Integrate position ---
  s.posX += s.velX * dt;
  s.posZ += s.velZ * dt;

  // --- Soft road walls ---
  if (s.posX > X_LIMIT) {
    s.posX = X_LIMIT;
    if (s.velX > 0) s.velX *= -0.2;
  } else if (s.posX < -X_LIMIT) {
    s.posX = -X_LIMIT;
    if (s.velX < 0) s.velX *= -0.2;
  }

  // Reaching either end auto-resets to the start line (also rescues a stuck car).
  if (s.posZ > Z_LIMIT || s.posZ < -Z_LIMIT) {
    resetVehicle(s);
    return;
  }

  s.speed = s.velX * Math.sin(s.heading) + s.velZ * Math.cos(s.heading);
}
