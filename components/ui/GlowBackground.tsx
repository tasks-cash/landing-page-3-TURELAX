"use client";

type GlowBackgroundProps = {
  className?: string;
};

export default function GlowBackground({ className = "" }: GlowBackgroundProps) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="bg-glow -left-32 top-0 h-[500px] w-[500px] bg-violet-500/15" />
      <div className="bg-glow -right-32 top-1/4 h-[400px] w-[400px] bg-purple-600/10" />
      <div className="bg-glow bottom-0 left-1/3 h-[300px] w-[600px] bg-violet-400/8" />
      <div className="bg-grid absolute inset-0 opacity-40" />
      <div className="noise-overlay" />
    </div>
  );
}
