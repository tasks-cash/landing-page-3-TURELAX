"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { usePathname } from "next/navigation";

export default function MouseGlow() {
  const pathname = usePathname();
  const [enabled, setEnabled] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 150, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 25 });

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(!isTouch && !reduced);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [enabled, mouseX, mouseY]);

  if (!enabled || pathname.startsWith("/dashboard")) return null;

  const isHome = pathname === "/";
  const glowSize = isHome ? 700 : 500;
  const glowOpacity = isHome ? 0.14 : 0.06;

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-[1]"
      aria-hidden
      style={{ x: springX, y: springY }}
    >
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: glowSize,
          height: glowSize,
          background: isHome
            ? `radial-gradient(circle, rgba(124, 58, 237, ${glowOpacity}) 0%, rgba(124, 58, 237, 0.05) 35%, transparent 70%)`
            : `radial-gradient(circle, rgba(124, 58, 237, ${glowOpacity}) 0%, rgba(124, 58, 237, 0.03) 40%, transparent 70%)`,
        }}
      />
    </motion.div>
  );
}
