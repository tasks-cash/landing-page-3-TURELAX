"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

type GlowBorderCardProps = {
  children: ReactNode;
  className?: string;
  highlighted?: boolean;
  delay?: number;
  noPadding?: boolean;
};

export default function GlowBorderCard({
  children,
  className = "",
  highlighted = false,
  delay = 0,
  noPadding = false,
}: GlowBorderCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className={`group relative ${className}`}
    >
      <div
        className={`absolute -inset-[1px] rounded-[1.3rem] bg-gradient-to-br from-violet-500/50 via-purple-600/30 to-violet-400/20 opacity-60 blur-[1px] transition-opacity duration-500 group-hover:opacity-100 ${
          highlighted ? "opacity-100 animate-pulse-glow" : ""
        }`}
      />
      <div className={`relative rounded-[1.25rem] border border-white/10 bg-gradient-to-br from-[#171F33]/95 to-[#131A2B]/95 backdrop-blur-xl ${noPadding ? "" : "p-6 md:p-8"}`}>
        <div className="pointer-events-none absolute inset-0 rounded-[1.25rem] bg-gradient-to-br from-violet-500/5 via-transparent to-purple-600/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="relative z-10">{children}</div>
      </div>
    </motion.div>
  );
}
