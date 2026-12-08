"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

type LuxuryPageHeaderProps = {
  label?: string;
  title: string;
  description?: string;
  badge?: string;
  actions?: ReactNode;
};

export default function LuxuryPageHeader({ label, title, description, badge, actions }: LuxuryPageHeaderProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="mb-10"
    >
      {label && <p className="lux-label mb-3">{label}</p>}
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="lux-display text-3xl text-zinc-50 sm:text-4xl">{title}</h1>
            {badge && (
              <span className="rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-zinc-400">
                {badge}
              </span>
            )}
          </div>
          {description && (
            <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-zinc-500">{description}</p>
          )}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
      </div>
    </motion.header>
  );
}
