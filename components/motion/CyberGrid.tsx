"use client";

import { motion } from "framer-motion";

type CyberGridProps = {
  className?: string;
  animated?: boolean;
  parallax?: boolean;
};

export default function CyberGrid({ className = "", animated = true, parallax = false }: CyberGridProps) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      <motion.div
        className="absolute inset-0 neon-grid"
        animate={
          animated
            ? { opacity: [0.35, 0.65, 0.35] }
            : undefined
        }
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(124, 58, 237, 0.08), transparent 70%)",
        }}
      />
      {parallax && (
        <motion.div
          className="absolute inset-0 bg-grid opacity-30"
          animate={{ backgroundPosition: ["0px 0px", "64px 64px"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
      )}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#030712] to-transparent" />
    </div>
  );
}
