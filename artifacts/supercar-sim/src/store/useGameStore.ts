import { create } from "zustand";

export type Screen = "landing" | "menu" | "garage" | "leaderboard" | "settings" | "game";

interface GameState {
  screen: Screen;
  setScreen: (screen: Screen) => void;

  masterVolume: number;
  sfxVolume: number;
  musicVolume: number;
  setMasterVolume: (v: number) => void;
  setSfxVolume: (v: number) => void;
  setMusicVolume: (v: number) => void;

  graphicsQuality: "low" | "medium" | "high" | "ultra";
  setGraphicsQuality: (q: "low" | "medium" | "high" | "ultra") => void;

  selectedCar: string;
  setSelectedCar: (car: string) => void;
}

export const useGameStore = create<GameState>((set) => ({
  screen: "landing",
  setScreen: (screen) => set({ screen }),

  masterVolume: 80,
  sfxVolume: 75,
  musicVolume: 60,
  setMasterVolume: (v) => set({ masterVolume: v }),
  setSfxVolume: (v) => set({ sfxVolume: v }),
  setMusicVolume: (v) => set({ musicVolume: v }),

  graphicsQuality: "high",
  setGraphicsQuality: (q) => set({ graphicsQuality: q }),

  selectedCar: "phantom-gt",
  setSelectedCar: (car) => set({ selectedCar: car }),
}));
