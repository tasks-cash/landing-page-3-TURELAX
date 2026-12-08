"use client";

import { motion } from "framer-motion";
import type { DemoMessage } from "@/lib/data/portal-demo";

type MessageBoxProps = {
  message: DemoMessage;
  index?: number;
};

export default function MessageBox({ message, index = 0 }: MessageBoxProps) {
  const mine = message.from === "me";
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.4) }}
      className={`flex ${mine ? "justify-end" : "justify-start"}`}
    >
      <div className={`max-w-[78%] ${mine ? "text-right" : "text-left"}`}>
        <div
          className={`inline-block rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
            mine
              ? "rounded-br-md bg-gradient-to-br from-violet-500/90 to-blue-600/90 text-white shadow-[0_4px_20px_rgba(124,58,237,0.2)]"
              : "rounded-bl-md border border-white/[0.07] bg-white/[0.04] text-slate-200"
          }`}
        >
          {message.text}
        </div>
        <p className="mt-1 px-1 text-[10px] text-slate-600">
          {!mine && <span className="font-medium text-slate-500">{message.author} · </span>}
          {message.time}
        </p>
      </div>
    </motion.div>
  );
}
