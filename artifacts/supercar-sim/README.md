# Supercar Simulator — Milestone 1

A browser-based 3D supercar simulator built with React, TypeScript, Vite, and Three.js.

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 + TypeScript | UI framework |
| Vite | Build tool & dev server |
| Tailwind CSS v4 | Styling |
| Three.js | 3D rendering (Milestone 2+) |
| React Three Fiber | React bindings for Three.js |
| @react-three/drei | R3F helper components |
| @react-three/rapier | Physics engine (Milestone 2+) |
| Zustand | Global state management |

---

## How to Run

This project lives inside a pnpm monorepo. From the **workspace root**:

```bash
# Install dependencies (once)
pnpm install

# Run the supercar-sim dev server
pnpm --filter @workspace/supercar-sim run dev
```

The app binds to the port set by the `PORT` environment variable (handled by the Replit workflow).

---

## Project Structure

```
artifacts/supercar-sim/
├── src/
│   ├── main.tsx                  # Entry point
│   ├── App.tsx                   # Root — screen router + keyboard shortcuts
│   ├── index.css                 # Global theme (dark luxury neon)
│   ├── store/
│   │   └── useGameStore.ts       # Zustand global state
│   ├── components/
│   │   └── ui/
│   │       ├── GameButton.tsx    # Reusable neon button
│   │       ├── Panel.tsx         # Reusable glass panel
│   │       └── LoadingScreen.tsx # Animated boot screen
│   └── screens/
│       ├── LandingScreen.tsx     # Title screen with car silhouette
│       ├── MainMenuScreen.tsx    # Play / Garage / Leaderboard / Settings
│       ├── GarageScreen.tsx      # Car selection with stat bars
│       ├── LeaderboardScreen.tsx # Mock global rankings table
│       ├── SettingsScreen.tsx    # Audio, Graphics, Controls, Account
│       └── GameScreen.tsx        # 3D viewport placeholder (Milestone 2)
```

---

## How to Test Milestone 1

1. Open the preview — you will see the animated **loading screen** (2 seconds).
2. The **Landing Screen** appears with a neon supercar silhouette and tech status badges.
3. Click **Enter Game** (or press `Enter`) → **Main Menu**.
4. From the menu:
   - **Play** → Game viewport placeholder screen.
   - **Garage** → Browse 3 unlocked cars, inspect stats, select your vehicle.
   - **Leaderboard** → Mock global ranking table with podium highlights.
   - **Settings** → Audio sliders, graphics quality preset, key bindings, account placeholder.
5. All navigation uses keyboard shortcuts (`Enter`, `Esc`) or button clicks.
6. Settings changes (volume sliders, toggles, graphics quality) persist in Zustand state while the app is open.

---

## Known Limitations (Milestone 1)

- No actual 3D scene yet — Three.js / Rapier are installed but not wired to a rendered scene.
- Leaderboard data is mocked (no backend or database).
- Car selection is saved in-memory only (no persistence across page refreshes).
- Audio engine is not implemented — sliders control state only.
- Key rebinding is not interactive.
- Online account / sign-in is a placeholder.

---

## Recommended — Milestone 2

1. **3D Track Scene** — Implement a Three.js + R3F canvas with a drivable track (Rapier physics).
2. **Vehicle Controller** — Keyboard/gamepad input, wheel physics, camera modes.
3. **HUD** — Live speedometer, gear indicator, lap timer, RPM bar.
4. **Backend API** — Express server for saving lap times and user sessions.
5. **Leaderboard persistence** — PostgreSQL + Drizzle ORM, real-time rankings.
6. **Audio Engine** — Engine sounds, skid SFX, ambient track audio.
7. **Garage upgrades** — Tuning sliders affecting vehicle physics.
