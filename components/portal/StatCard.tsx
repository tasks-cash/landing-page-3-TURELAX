"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";

type StatCardProps = {
  label: string;
  value: string;
  icon?: ReactNode;
  change?: string;
  trend?: "up" | "down";
  hint?: string;
  index?: number;
  accent?: "cyan" | "violet" | "emerald" | "amber";
};

const accents = {
  cyan: { icon: "border-violet-500/25 bg-violet-500/10 text-violet-400", glow: "from-violet-500/10" },
  violet: { icon: "border-violet-500/25 bg-violet-500/10 text-violet-400", glow: "from-violet-500/10" },
  emerald: { icon: "border-emerald-500/25 bg-emerald-500/10 text-emerald-400", glow: "from-emerald-500/10" },
  amber: { icon: "border-amber-500/25 bg-amber-500/10 text-amber-400", glow: "from-amber-500/10" },
};

export default function StatCard({
  label,
  value,
  icon,
  change,
  trend,
  hint,
  index = 0,
  accent = "cyan",
}: StatCardProps) {
  const a = accents[accent];
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#171F33]/95 to-[#131A2B]/90 p-5 backdrop-blur-xl card-hover-lift"
    >
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${a.glow} to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">{label}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-white">{value}</p>
          {change && (
            <p className={`mt-2 flex items-center gap-1 text-xs font-medium ${trend === "down" ? "text-rose-400" : "text-emerald-400"}`}>
              {trend === "down" ? <TrendingDown className="h-3 w-3" /> : <TrendingUp className="h-3 w-3" />}
              {change}
            </p>
          )}
          {hint && !change && <p className="mt-2 text-xs text-slate-500">{hint}</p>}
        </div>
        {icon && (
          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${a.icon} transition-transform duration-300 group-hover:scale-110`}>
            {icon}
          </div>
        )}
      </div>
    </motion.div>
  );
}
