import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface LoadingScreenProps {
  message?: string;
  onComplete?: () => void;
  duration?: number;
}

export function LoadingScreen({
  message = "Initializing Systems",
  onComplete,
  duration = 2500,
}: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [statusLine, setStatusLine] = useState("Connecting to servers...");

  const statusMessages = [
    "Connecting to servers...",
    "Loading vehicle data...",
    "Calibrating physics engine...",
    "Rendering environment...",
    "Synchronizing telemetry...",
    "System ready.",
  ];

  useEffect(() => {
    const step = duration / 100;
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(p + 1, 100);
        const msgIndex = Math.floor((next / 100) * (statusMessages.length - 1));
        setStatusLine(statusMessages[msgIndex]);
        return next;
      });
    }, step);

    return () => clearInterval(interval);
  }, [duration]);

  useEffect(() => {
    if (progress === 100 && onComplete) {
      const t = setTimeout(onComplete, 300);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [progress, onComplete]);

  return (
    <div className="fixed inset-0 bg-background flex flex-col items-center justify-center z-50 grid-bg">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00e5ff]/5 rounded-full blur-3xl pulse-glow" />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#a855f7]/5 rounded-full blur-3xl pulse-glow"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8 w-full max-w-sm px-8">
        {/* Logo mark */}
        <div className="relative">
          <div className="w-20 h-20 border-2 border-[#00e5ff]/40 rotate-45 flex items-center justify-center">
            <div className="w-12 h-12 border border-[#00e5ff]/20 rotate-0 bg-[#00e5ff]/5" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[#00e5ff] font-mono font-black text-xl">
              SC
            </span>
          </div>
          {/* Rotating ring */}
          <div
            className="absolute -inset-3 border border-dashed border-[#00e5ff]/20 rounded-full"
            style={{ animation: "spin 8s linear infinite" }}
          />
        </div>

        {/* Title */}
        <div className="text-center">
          <h1 className="font-mono text-sm uppercase tracking-[0.4em] text-white/50">
            Supercar Simulator
          </h1>
          <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] neon-text-cyan">
            {message}
          </p>
        </div>

        {/* Progress bar */}
        <div className="w-full">
          <div className="flex justify-between items-center mb-2">
            <span className="font-mono text-xs text-white/30 uppercase tracking-wider">
              {statusLine}
            </span>
            <span className="font-mono text-xs neon-text-cyan">{progress}%</span>
          </div>

          <div className="w-full h-px bg-white/10 relative overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#00e5ff] to-[#a855f7] transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
            {/* Shimmer */}
            <div
              className="absolute inset-y-0 w-20 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              style={{
                left: `${progress - 10}%`,
                transition: "left 0.1s",
              }}
            />
          </div>

          {/* Tick marks */}
          <div className="flex justify-between mt-1">
            {[0, 25, 50, 75, 100].map((tick) => (
              <div
                key={tick}
                className={cn(
                  "w-px h-1 transition-colors duration-300",
                  progress >= tick ? "bg-[#00e5ff]/60" : "bg-white/10"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
