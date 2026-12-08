"use client";

import { motion } from "framer-motion";

type FloatingOrbsProps = {
  className?: string;
  count?: number;
};

const orbs = [
  { size: 420, color: "bg-violet-500/12", x: "-10%", y: "5%", duration: 18 },
  { size: 320, color: "bg-purple-600/10", x: "75%", y: "15%", duration: 22 },
  { size: 280, color: "bg-violet-400/8", x: "40%", y: "70%", duration: 20 },
  { size: 200, color: "bg-violet-500/8", x: "85%", y: "60%", duration: 16 },
];

export default function FloatingOrbs({ className = "", count = 4 }: FloatingOrbsProps) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {orbs.slice(0, count).map((orb, i) => (
        <motion.div
          key={i}
          className={`bg-glow absolute rounded-full ${orb.color}`}
          style={{
            width: orb.size,
            height: orb.size,
            left: orb.x,
            top: orb.y,
          }}
          animate={{
            x: [0, 20, -15, 0],
            y: [0, -25, 15, 0],
            scale: [1, 1.08, 0.95, 1],
            opacity: [0.5, 0.8, 0.6, 0.5],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
