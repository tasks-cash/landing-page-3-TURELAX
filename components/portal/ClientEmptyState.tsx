"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

type ClientEmptyStateProps = {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
  secondaryAction?: ReactNode;
  className?: string;
};

/**
 * Shared customer-area empty state — white surface, refined border, balanced
 * spacing, primary action and optional secondary action. Localized strings
 * are provided by the calling page via the existing dictionaries.
 */
export default function ClientEmptyState({
  icon,
  title,
  description,
  action,
  secondaryAction,
  className = "",
}: ClientEmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col items-center justify-center rounded-2xl border border-[#E2DED6] bg-white px-6 py-16 text-center ${className}`}
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E2DED6] bg-[#F1EFEA] text-[#8B7355]">
        {icon}
      </div>
      <h3 className="mt-5 font-display text-2xl text-[#171717]">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-[#66645F]">{description}</p>
      {(action || secondaryAction) && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {action}
          {secondaryAction}
        </div>
      )}
    </motion.div>
  );
}