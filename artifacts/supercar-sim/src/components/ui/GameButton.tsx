import { cn } from "@/lib/utils";
import { type ButtonHTMLAttributes, forwardRef } from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "gold";
export type ButtonSize = "sm" | "md" | "lg" | "xl";

interface GameButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  neon?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: [
    "bg-[#00e5ff]/10 border border-[#00e5ff]/60 text-[#00e5ff]",
    "hover:bg-[#00e5ff]/20 hover:border-[#00e5ff] hover:shadow-[0_0_20px_rgba(0,229,255,0.4)]",
    "active:bg-[#00e5ff]/30",
  ].join(" "),
  secondary: [
    "bg-white/5 border border-white/10 text-white/80",
    "hover:bg-white/10 hover:border-white/20 hover:text-white",
    "active:bg-white/15",
  ].join(" "),
  ghost: [
    "bg-transparent border border-transparent text-white/60",
    "hover:bg-white/5 hover:text-white/90 hover:border-white/10",
    "active:bg-white/10",
  ].join(" "),
  danger: [
    "bg-[#ff2d55]/10 border border-[#ff2d55]/60 text-[#ff2d55]",
    "hover:bg-[#ff2d55]/20 hover:border-[#ff2d55] hover:shadow-[0_0_20px_rgba(255,45,85,0.4)]",
    "active:bg-[#ff2d55]/30",
  ].join(" "),
  gold: [
    "bg-[#ffd700]/10 border border-[#ffd700]/60 text-[#ffd700]",
    "hover:bg-[#ffd700]/20 hover:border-[#ffd700] hover:shadow-[0_0_20px_rgba(255,215,0,0.4)]",
    "active:bg-[#ffd700]/30",
  ].join(" "),
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs tracking-widest",
  md: "px-6 py-3 text-sm tracking-widest",
  lg: "px-8 py-4 text-base tracking-widest",
  xl: "px-12 py-5 text-lg tracking-widest",
};

export const GameButton = forwardRef<HTMLButtonElement, GameButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      neon = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      className,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled}
        className={cn(
          "relative inline-flex items-center justify-center gap-2 font-mono font-semibold uppercase",
          "transition-all duration-200 cursor-pointer select-none",
          "clip-corner-both",
          variantClasses[variant],
          sizeClasses[size],
          fullWidth && "w-full",
          disabled && "opacity-40 cursor-not-allowed pointer-events-none",
          neon && variant === "primary" && "shadow-[0_0_15px_rgba(0,229,255,0.3)]",
          className
        )}
        {...props}
      >
        {leftIcon && <span className="shrink-0">{leftIcon}</span>}
        <span>{children}</span>
        {rightIcon && <span className="shrink-0">{rightIcon}</span>}

        {/* Corner accents */}
        <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-current opacity-60" />
        <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-current opacity-60" />
      </button>
    );
  }
);

GameButton.displayName = "GameButton";
