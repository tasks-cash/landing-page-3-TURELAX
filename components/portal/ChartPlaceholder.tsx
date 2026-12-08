"use client";

import { motion } from "framer-motion";
import { formatCurrency } from "@/lib/data/portal-demo";

type ChartPlaceholderProps = {
  data: { month: string; value: number }[];
  title?: string;
  subtitle?: string;
  className?: string;
};

export default function ChartPlaceholder({ data, title, subtitle, className = "" }: ChartPlaceholderProps) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div className={`rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#171F33]/90 to-[#131A2B]/85 p-6 backdrop-blur-xl ${className}`}>
      {(title || subtitle) && (
        <div className="mb-6 flex items-center justify-between">
          <div>
            {title && <h3 className="text-sm font-semibold text-white">{title}</h3>}
            {subtitle && <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>}
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-violet-400 to-blue-500" />
            Revenue
          </div>
        </div>
      )}
      <div className="flex h-48 items-end gap-2 sm:gap-3">
        {data.map((d, i) => (
          <div key={d.month} className="group relative flex flex-1 flex-col items-center gap-2">
            <div className="pointer-events-none absolute -top-9 z-10 whitespace-nowrap rounded-lg border border-white/10 bg-[#131A2B] px-2.5 py-1.5 text-[10px] font-semibold text-violet-300 opacity-0 shadow-xl transition-opacity duration-200 group-hover:opacity-100">
              {formatCurrency(d.value)}
            </div>
            <div className="flex h-40 w-full items-end">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${(d.value / max) * 100}%` }}
                transition={{ duration: 0.7, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="w-full rounded-t-md bg-gradient-to-t from-violet-500/20 via-violet-400/50 to-violet-300/80 transition-all duration-300 group-hover:from-violet-500/40 group-hover:to-violet-300 group-hover:shadow-[0_0_20px_rgba(124,58,237,0.35)]"
              />
            </div>
            <span className="text-[10px] font-medium text-slate-600">{d.month}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
