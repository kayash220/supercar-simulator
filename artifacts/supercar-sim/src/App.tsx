import { useState, useEffect } from "react";
import { useGameStore } from "@/store/useGameStore";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { LandingScreen } from "@/screens/LandingScreen";
import { MainMenuScreen } from "@/screens/MainMenuScreen";
import { GarageScreen } from "@/screens/GarageScreen";
import { LeaderboardScreen } from "@/screens/LeaderboardScreen";
import { SettingsScreen } from "@/screens/SettingsScreen";
import { GameScreen } from "@/screens/GameScreen";

export default function App() {
  const screen = useGameStore((s) => s.screen);
  const setScreen = useGameStore((s) => s.setScreen);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" && screen === "landing") {
        setScreen("game");
      }
      if (e.key === "Escape" && screen === "menu") {
        setScreen("landing");
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [screen, setScreen]);

  if (loading) {
    return (
      <LoadingScreen
        message="Initializing Systems"
        duration={2200}
        onComplete={() => setLoading(false)}
      />
    );
  }

  return (
    <div className="w-screen h-screen overflow-hidden bg-background">
      {screen === "landing" && <LandingScreen />}
      {screen === "menu" && <MainMenuScreen />}
      {screen === "garage" && <GarageScreen />}
      {screen === "leaderboard" && <LeaderboardScreen />}
      {screen === "settings" && <SettingsScreen />}
      {screen === "game" && <GameScreen />}
    </div>
  );
}
