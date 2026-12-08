"use client";

import { motion } from "framer-motion";
import { Check, Circle, Clock } from "lucide-react";
import type { DemoMilestone } from "@/lib/data/portal-demo";

type TimelineProps = {
  items: DemoMilestone[];
  className?: string;
};

export default function Timeline({ items, className = "" }: TimelineProps) {
  return (
    <ol className={`relative space-y-0 ${className}`}>
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return (
          <motion.li
            key={`${item.title}-${i}`}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: i * 0.08 }}
            className="relative flex gap-4 pb-7 last:pb-0"
          >
            {!isLast && (
              <span
                className={`absolute left-[13px] top-7 h-[calc(100%-1.25rem)] w-px ${
                  item.status === "done" ? "bg-gradient-to-b from-violet-500/60 to-violet-500/15" : "bg-white/[0.08]"
                }`}
              />
            )}
            <span
              className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${
                item.status === "done"
                  ? "border-violet-500/50 bg-violet-500/15 text-violet-400 shadow-[0_0_14px_rgba(124,58,237,0.3)]"
                  : item.status === "current"
                    ? "border-amber-500/50 bg-amber-500/15 text-amber-400 shadow-[0_0_14px_rgba(245,158,11,0.25)]"
                    : "border-white/10 bg-white/[0.03] text-slate-600"
              }`}
            >
              {item.status === "done" ? (
                <Check className="h-3.5 w-3.5" />
              ) : item.status === "current" ? (
                <Clock className="h-3.5 w-3.5" />
              ) : (
                <Circle className="h-2.5 w-2.5" />
              )}
            </span>
            <div className="min-w-0 pt-0.5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <p className={`text-sm font-semibold ${item.status === "upcoming" ? "text-slate-500" : "text-white"}`}>
                  {item.title}
                </p>
                <span className="text-xs text-slate-600">{item.date}</span>
                {item.status === "current" && (
                  <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold text-amber-400">
                    In progress
                  </span>
                )}
              </div>
              {item.description && <p className="mt-1 text-xs leading-relaxed text-slate-500">{item.description}</p>}
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}
