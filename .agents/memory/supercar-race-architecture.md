---
name: Supercar race architecture
description: How the supercar-sim circuit, collision, and race progression fit together — conventions to keep when extending it.
---

# Supercar-sim race architecture (since Milestone 4)

The whole circuit is derived from a single source of truth: a **centerline polyline**
(closed rounded-rectangle loop) in `artifacts/supercar-sim/src/game/track/trackData.ts`.
Everything else is computed from it, so adding/altering track shape only means changing
that file's `buildCenterline()` + extents.

## Conventions to keep
- **Collision** is NOT in the physics model. `vehiclePhysics.stepVehicle()` is track-agnostic;
  `constrainToTrack()` (in trackData) does nearest-point-on-path lateral clamp + outward-velocity
  removal, called by `CarController` AFTER `stepVehicle`. Keep that separation — don't reintroduce
  track-specific bounds into vehiclePhysics.
- **Checkpoints** are gates derived from the centerline. `GATES[0]` is the start/finish line;
  `GATES[1..]` are checkpoints. The car starts behind gate 0, so the tracker's `nextGate` starts at 1.
  Crossing is detected by a sign change of along-tangent distance to the *single active gate*
  (`raceProgress.ts`) — this enforces in-order checkpoints for free. After any teleport (R reset or
  restart) call `resyncTracker()` or it can false-trigger.
- **Reset coordination**: `VehicleState.resetCount` is bumped by `resetVehicle()`. CarController
  watches it (R reset) and `raceStore.raceId` (restart) to resync the gate tracker.
- **Race lifecycle**: `raceStore` (zustand) holds phase/lap/checkpoints/times; `RaceManager`
  (non-visual, in GameScreen) runs the countdown keyed by `raceId` and calls `beginRace()`.
  The frame loop reads `useRaceStore.getState()` (no re-render coupling) and only steps physics
  during phase `racing`.
- **Timer**: never written per-frame to the store. HUD computes elapsed from `startTime` +
  `performance.now()` in its own rAF (`RaceHUD`). Best time persists in localStorage key
  `supercarSim.bestTimeMs`.

**Why:** keeping collision/checkpoints centerline-derived means new track layouts, more laps, or
extra checkpoints are data changes, not rewrites. Tunables: `TOTAL_LAPS`, `TOTAL_CHECKPOINTS`
(= GATE_COUNT-1), `TRACK_EX/EZ/CORNER_R`, `TRACK_WIDTH`/`COLLISION_HALF` in trackData.
