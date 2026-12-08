"use client";

export default function LuxuryAmbient() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="lux-grain" aria-hidden="true" />
      <div className="lux-orb lux-orb-1" aria-hidden="true" />
      <div className="lux-orb lux-orb-2" aria-hidden="true" />
      <div className="lux-orb lux-orb-3" aria-hidden="true" />
      {/* Subtle horizon line — Vercel-inspired */}
      <div
        className="absolute left-0 right-0 top-[35%] h-px opacity-[0.07]"
        style={{
          background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.8) 50%, transparent 100%)",
        }}
        aria-hidden="true"
      />
      {/* Dot grid — Linear-inspired */}
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent)",
        }}
        aria-hidden="true"
      />
    </div>
  );
}
