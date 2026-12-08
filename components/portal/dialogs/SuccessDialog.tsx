"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Sparkles } from "lucide-react";
import PremiumDialog from "./PremiumDialog";
import Button from "../Button";

type SuccessDialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
};

export default function SuccessDialog({
  open,
  onClose,
  title,
  description,
  actionLabel = "Continue",
  onAction,
}: SuccessDialogProps) {
  return (
    <PremiumDialog open={open} onClose={onClose} size="sm" hideClose contentClassName="px-8 py-10 text-center">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
        className="relative mx-auto flex h-20 w-20 items-center justify-center"
      >
        <motion.span
          animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="absolute inset-0 rounded-full bg-emerald-500/20 blur-xl"
        />
        <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 shadow-[0_0_40px_rgba(52,211,153,0.25)]">
          <CheckCircle2 className="h-8 w-8 text-emerald-400" />
        </div>
        <motion.span
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="absolute -right-1 -top-1 text-indigo-400"
        >
          <Sparkles className="h-4 w-4" />
        </motion.span>
      </motion.div>
      <motion.h3
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-6 text-xl font-semibold tracking-tight text-white"
      >
        {title}
      </motion.h3>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28 }}
          className="mt-2 text-sm leading-relaxed text-zinc-500"
        >
          {description}
        </motion.p>
      )}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="mt-8">
        <Button
          variant="primary"
          className="w-full"
          onClick={() => {
            onAction?.();
            onClose();
          }}
        >
          {actionLabel}
        </Button>
      </motion.div>
    </PremiumDialog>
  );
}
