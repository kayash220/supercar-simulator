import { Component, type ReactNode } from "react";

/** Returns true if the browser can create a WebGL context. */
export function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

interface FallbackProps {
  onExit: () => void;
}

export function WebGLFallback({ onExit }: FallbackProps) {
  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center bg-background grid-bg">
      <div className="glass-panel-dark max-w-md mx-6 p-8 rounded-lg border border-[#ff2d55]/30 text-center">
        <div className="w-12 h-12 mx-auto mb-4 border-2 border-[#ff2d55]/40 rotate-45 flex items-center justify-center">
          <span className="-rotate-45 text-[#ff2d55] text-xl">!</span>
        </div>
        <h2 className="font-mono text-sm uppercase tracking-[0.25em] neon-text-red mb-2">
          3D Unavailable
        </h2>
        <p className="font-mono text-xs text-white/40 uppercase tracking-widest leading-relaxed mb-6">
          This device or browser could not start WebGL. Enable hardware
          acceleration or try a different browser to view the 3D circuit.
        </p>
        <button
          onClick={onExit}
          className="font-mono text-xs uppercase tracking-widest text-[#00e5ff] border border-[#00e5ff]/40 px-6 py-2 rounded hover:bg-[#00e5ff]/10 transition-colors"
        >
          ← Back to Menu
        </button>
      </div>
    </div>
  );
}

interface BoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

interface BoundaryState {
  hasError: boolean;
}

/** Catches render errors from the WebGL canvas and shows a graceful fallback. */
export class CanvasErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  constructor(props: BoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}
