"use client";

import { Bell, Search } from "lucide-react";
import { motion } from "framer-motion";

type DashboardHeaderProps = {
  title: string;
  subtitle?: string;
};

export default function DashboardHeader({ title, subtitle }: DashboardHeaderProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex h-16 items-center justify-between border-b border-white/5 bg-[#111827]/80 px-6 backdrop-blur-2xl"
    >
      <div>
        <h1 className="text-lg font-semibold text-white">{title}</h1>
        {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-3">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="search"
            placeholder="Search..."
            className="w-64 rounded-xl border border-white/5 bg-white/5 py-2 pl-10 pr-4 text-sm text-white placeholder:text-slate-600 transition focus:border-violet-500/40 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
          />
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="button"
          className="relative rounded-xl p-2 text-slate-400 hover:bg-white/5 hover:text-white"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_8px_rgba(124,58,237,0.6)]" />
        </motion.button>
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-purple-600 text-xs font-bold text-white shadow-[0_0_20px_rgba(124,58,237,0.25)]"
        >
          JD
        </motion.div>
      </div>
    </motion.header>
  );
}
