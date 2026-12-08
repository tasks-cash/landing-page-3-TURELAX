"use client";

import { motion } from "framer-motion";
import { FileText, Image as ImageIcon, FileArchive, FileCode, Film, PenTool, File, Download } from "lucide-react";
import type { DemoFile } from "@/lib/data/portal-demo";

const typeConfig: Record<DemoFile["type"], { icon: React.ReactNode; color: string }> = {
  pdf: { icon: <FileText className="h-5 w-5" />, color: "border-rose-500/25 bg-rose-500/10 text-rose-400" },
  image: { icon: <ImageIcon className="h-5 w-5" />, color: "border-violet-500/25 bg-violet-500/10 text-violet-400" },
  zip: { icon: <FileArchive className="h-5 w-5" />, color: "border-amber-500/25 bg-amber-500/10 text-amber-400" },
  doc: { icon: <FileText className="h-5 w-5" />, color: "border-blue-500/25 bg-blue-500/10 text-blue-400" },
  video: { icon: <Film className="h-5 w-5" />, color: "border-pink-500/25 bg-pink-500/10 text-pink-400" },
  figma: { icon: <PenTool className="h-5 w-5" />, color: "border-emerald-500/25 bg-emerald-500/10 text-emerald-400" },
  code: { icon: <FileCode className="h-5 w-5" />, color: "border-violet-500/25 bg-violet-500/10 text-violet-400" },
};

type FileCardProps = {
  file: DemoFile;
  index?: number;
};

export default function FileCard({ file, index = 0 }: FileCardProps) {
  const cfg = typeConfig[file.type] ?? { icon: <File className="h-5 w-5" />, color: "border-slate-500/25 bg-slate-500/10 text-slate-400" };
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.4) }}
      className="group flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#171F33]/90 to-[#131A2B]/85 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-500/25"
    >
      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${cfg.color}`}>
        {cfg.icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-white">{file.name}</p>
        <p className="mt-0.5 truncate text-xs text-slate-500">
          {file.size} · {file.uploadedBy} · {file.date}
        </p>
      </div>
      <button
        type="button"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.07] text-slate-500 transition hover:border-violet-500/40 hover:text-violet-400 hover:shadow-[0_0_16px_rgba(124,58,237,0.15)]"
        aria-label={`Download ${file.name}`}
      >
        <Download className="h-4 w-4" />
      </button>
    </motion.div>
  );
}
