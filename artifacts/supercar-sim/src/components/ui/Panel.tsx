import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

interface PanelProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "dark" | "bordered" | "neon";
  neonColor?: "cyan" | "purple" | "gold" | "red";
  title?: string;
  subtitle?: string;
  headerRight?: React.ReactNode;
}

const neonColorMap = {
  cyan: {
    border: "border-[#00e5ff]/40",
    glow: "shadow-[0_0_20px_rgba(0,229,255,0.15)]",
    title: "text-[#00e5ff]",
    stripe: "from-transparent via-[#00e5ff] to-transparent",
  },
  purple: {
    border: "border-[#a855f7]/40",
    glow: "shadow-[0_0_20px_rgba(168,85,247,0.15)]",
    title: "text-[#a855f7]",
    stripe: "from-transparent via-[#a855f7] to-transparent",
  },
  gold: {
    border: "border-[#ffd700]/40",
    glow: "shadow-[0_0_20px_rgba(255,215,0,0.15)]",
    title: "text-[#ffd700]",
    stripe: "from-transparent via-[#ffd700] to-transparent",
  },
  red: {
    border: "border-[#ff2d55]/40",
    glow: "shadow-[0_0_20px_rgba(255,45,85,0.15)]",
    title: "text-[#ff2d55]",
    stripe: "from-transparent via-[#ff2d55] to-transparent",
  },
};

export function Panel({
  variant = "default",
  neonColor = "cyan",
  title,
  subtitle,
  headerRight,
  className,
  children,
  ...props
}: PanelProps) {
  const neon = neonColorMap[neonColor];

  return (
    <div
      className={cn(
        "relative",
        variant === "default" && "glass-panel rounded-lg",
        variant === "dark" && "glass-panel-dark rounded-lg",
        variant === "bordered" && [
          "glass-panel rounded-lg border",
          neon.border,
          neon.glow,
        ],
        variant === "neon" && [
          "glass-panel rounded-lg border",
          neon.border,
          neon.glow,
        ],
        className
      )}
      {...props}
    >
      {/* Top stripe accent */}
      {(variant === "bordered" || variant === "neon") && (
        <div
          className={cn(
            "absolute top-0 left-8 right-8 h-px bg-gradient-to-r opacity-60",
            neon.stripe
          )}
        />
      )}

      {(title || subtitle || headerRight) && (
        <div className="flex items-start justify-between px-6 pt-5 pb-4">
          <div>
            {title && (
              <h3
                className={cn(
                  "font-mono text-xs uppercase tracking-[0.2em] font-semibold",
                  variant === "neon" || variant === "bordered"
                    ? neon.title
                    : "text-white/70"
                )}
              >
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="mt-1 text-xs text-white/40">{subtitle}</p>
            )}
          </div>
          {headerRight && <div>{headerRight}</div>}
        </div>
      )}

      <div className={cn((title || subtitle || headerRight) && "px-6 pb-6")}>
        {children}
      </div>

      {/* Corner accents */}
      <span className="absolute top-0 left-0 w-3 h-3 border-t border-l border-white/10" />
      <span className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-white/10" />
    </div>
  );
}
