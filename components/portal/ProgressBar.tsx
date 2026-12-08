"use client";

import { motion } from "framer-motion";

type ProgressBarProps = {
  value: number;
  showLabel?: boolean;
  size?: "sm" | "md";
  className?: string;
};

export default function ProgressBar({ value, showLabel = false, size = "md", className = "" }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div className={className}>
      {showLabel && (
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className="font-medium text-slate-400">Progress</span>
          <span className="font-semibold text-violet-400">{clamped}%</span>
        </div>
      )}
      <div className={`w-full overflow-hidden rounded-full bg-white/5 ${size === "sm" ? "h-1.5" : "h-2"}`}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${clamped}%` }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className={`h-full rounded-full ${
            clamped >= 100
              ? "bg-gradient-to-r from-emerald-400 to-emerald-500 shadow-[0_0_10px_rgba(52,211,153,0.5)]"
              : "bg-gradient-to-r from-violet-400 to-blue-500 shadow-[0_0_10px_rgba(124,58,237,0.45)]"
          }`}
        />
      </div>
    </div>
  );
}
