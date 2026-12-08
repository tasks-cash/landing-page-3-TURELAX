"use client";

import { motion } from "framer-motion";
import { AlertTriangle, RefreshCw } from "lucide-react";

type LuxuryErrorStateProps = {
  message?: string;
  onRetry?: () => void;
};

export default function LuxuryErrorState({
  message = "Something went wrong. Please try again.",
  onRetry,
}: LuxuryErrorStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="lux-panel flex flex-col items-center justify-center px-8 py-16 text-center"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-500/25 bg-amber-500/10 text-amber-400">
        <AlertTriangle className="h-6 w-6" />
      </div>
      <h3 className="mt-5 text-base font-semibold text-zinc-100">Unable to load</h3>
      <p className="mt-2 max-w-sm text-sm text-zinc-500">{message}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className="lux-btn-ghost mt-6">
          <RefreshCw className="h-4 w-4" />
          Try again
        </button>
      )}
    </motion.div>
  );
}
