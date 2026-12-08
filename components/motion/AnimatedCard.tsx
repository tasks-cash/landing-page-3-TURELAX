"use client";

import { ReactNode, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

type AnimatedCardProps = {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
  float?: boolean;
  glow?: boolean;
  delay?: number;
  noPadding?: boolean;
};

export default function AnimatedCard({
  children,
  className = "",
  tilt = true,
  float = false,
  glow = true,
  delay = 0,
  noPadding = false,
}: AnimatedCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 300, damping: 30 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!tilt || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={tilt ? { rotateX, rotateY, transformPerspective: 1000 } : undefined}
      className={`group relative ${float ? "animate-float" : ""} ${className}`}
    >
      {glow && (
        <div className="pointer-events-none absolute -inset-px rounded-[1.25rem] bg-gradient-to-br from-violet-500/20 via-transparent to-purple-600/20 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />
      )}
      <div className="glass-card glass-card-hover relative h-full overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-purple-600/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div className={`relative z-10 ${noPadding ? "" : "p-6"}`}>{children}</div>
      </div>
    </motion.div>
  );
}
