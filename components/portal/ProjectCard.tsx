"use client";

import { motion } from "framer-motion";
import { CalendarDays, ExternalLink, ArrowRight, Users } from "lucide-react";
import StatusBadge from "./StatusBadge";
import ProgressBar from "./ProgressBar";
import Button from "./Button";
import type { DemoProject } from "@/lib/data/portal-demo";

type ProjectCardProps = {
  project: DemoProject;
  href: string;
  index?: number;
  showClient?: boolean;
};

export default function ProjectCard({ project, href, index = 0, showClient = false }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.07, 0.5), ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#171F33]/95 to-[#131A2B]/90 backdrop-blur-xl card-hover-lift"
    >
      <div className="flex-1 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-sm font-bold leading-snug text-white">{project.name}</h3>
          <StatusBadge status={project.status} />
        </div>
        {showClient && <p className="mt-1 text-xs text-slate-500">{project.client}</p>}
        <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-slate-500">{project.description}</p>
        <ProgressBar value={project.progress} showLabel className="mt-4" />
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-slate-500">
          <span className="flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5 text-slate-600" />
            Due {project.deadline}
          </span>
          <span className="flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-slate-600" />
            {project.team.length} team member{project.team.length !== 1 ? "s" : ""}
          </span>
        </div>
      </div>
      <div className="flex gap-2.5 border-t border-white/[0.06] bg-white/[0.015] px-5 py-3.5">
        <Button href={href} size="sm" variant="secondary" className="flex-1" icon={<ArrowRight className="h-3.5 w-3.5" />}>
          View Details
        </Button>
        <Button href={project.livePreviewUrl} size="sm" variant="outline" icon={<ExternalLink className="h-3.5 w-3.5" />}>
          Live Preview
        </Button>
      </div>
    </motion.div>
  );
}
