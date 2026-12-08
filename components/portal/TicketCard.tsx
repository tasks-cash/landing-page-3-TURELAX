"use client";

import { motion } from "framer-motion";
import { Clock, UserCircle2 } from "lucide-react";
import StatusBadge from "./StatusBadge";
import type { DemoTicket } from "@/lib/data/portal-demo";

type TicketCardProps = {
  ticket: DemoTicket;
  index?: number;
  selected?: boolean;
  onClick?: () => void;
  showClient?: boolean;
};

export default function TicketCard({ ticket, index = 0, selected, onClick, showClient = false }: TicketCardProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.06, 0.4) }}
      className={`w-full rounded-2xl border p-4 text-left transition-all duration-300 ${
        selected
          ? "border-violet-500/40 bg-violet-500/[0.07] shadow-[0_0_30px_rgba(124,58,237,0.1)]"
          : "border-white/[0.07] bg-gradient-to-br from-[#171F33]/90 to-[#131A2B]/85 hover:-translate-y-0.5 hover:border-violet-500/25"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">{ticket.id}</p>
          <h3 className="mt-1 truncate text-sm font-semibold text-white">{ticket.subject}</h3>
          {showClient && <p className="mt-0.5 text-xs text-slate-500">{ticket.client}</p>}
        </div>
        <StatusBadge status={ticket.priority} dot={false} />
      </div>
      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-500">{ticket.preview}</p>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5">
        <StatusBadge status={ticket.status} />
        <span className="flex items-center gap-1.5 text-[11px] text-slate-500">
          <Clock className="h-3 w-3 text-slate-600" />
          {ticket.lastUpdate}
        </span>
        <span className="flex items-center gap-1.5 text-[11px] text-slate-500">
          <UserCircle2 className="h-3 w-3 text-slate-600" />
          {ticket.assignee}
        </span>
      </div>
    </motion.button>
  );
}
