"use client";

import { motion } from "framer-motion";
import { FolderKanban, FileText, MessageSquare, Headphones } from "lucide-react";
import type { DemoNotification } from "@/lib/data/portal-demo";

const typeConfig: Record<DemoNotification["type"], { icon: React.ReactNode; color: string; label: string }> = {
  project: { icon: <FolderKanban className="h-4 w-4" />, color: "border-violet-500/25 bg-violet-500/10 text-violet-400", label: "Project" },
  invoice: { icon: <FileText className="h-4 w-4" />, color: "border-amber-500/25 bg-amber-500/10 text-amber-400", label: "Invoice" },
  message: { icon: <MessageSquare className="h-4 w-4" />, color: "border-violet-500/25 bg-violet-500/10 text-violet-400", label: "Message" },
  support: { icon: <Headphones className="h-4 w-4" />, color: "border-emerald-500/25 bg-emerald-500/10 text-emerald-400", label: "Support" },
};

type NotificationCardProps = {
  notification: DemoNotification;
  index?: number;
};

export default function NotificationCard({ notification, index = 0 }: NotificationCardProps) {
  const cfg = typeConfig[notification.type];
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.4) }}
      className={`group flex items-start gap-4 rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-0.5 ${
        notification.read
          ? "border-white/[0.05] bg-white/[0.015]"
          : "border-violet-500/15 bg-gradient-to-br from-violet-500/[0.06] to-transparent shadow-[0_0_24px_rgba(124,58,237,0.05)]"
      }`}
    >
      <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${cfg.color}`}>
        {cfg.icon}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className={`text-sm font-semibold ${notification.read ? "text-slate-300" : "text-white"}`}>
            {notification.title}
          </p>
          {!notification.read && <span className="h-2 w-2 shrink-0 rounded-full bg-violet-400 shadow-[0_0_8px_rgba(124,58,237,0.7)]" />}
        </div>
        <p className="mt-1 text-xs leading-relaxed text-slate-500">{notification.description}</p>
        <p className="mt-1.5 text-[11px] text-slate-600">{notification.time}</p>
      </div>
    </motion.div>
  );
}
