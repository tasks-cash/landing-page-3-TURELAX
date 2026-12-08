"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion } from "framer-motion";

type LuxuryCardProps = {
  children: ReactNode;
  className?: string;
  glow?: boolean;
  delay?: number;
};

export default function LuxuryCard({ children, className = "", glow = true, delay = 0 }: LuxuryCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMove(e: MouseEvent) {
    if (!ref.current || !glow) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    ref.current.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMove}
      className={`lux-card lux-card-glow ${className}`}
    >
      {children}
    </motion.div>
  );
}
