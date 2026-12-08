"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarDays, ExternalLink, ArrowRight, Users, Flag } from "lucide-react";
import StatusBadge from "../StatusBadge";
import LuxuryProgressRing from "./LuxuryProgressRing";
import type { DemoProject } from "@/lib/data/portal-demo";

type LuxuryProjectCardProps = {
  project: DemoProject;
  href: string;
  index?: number;
};

export default function LuxuryProjectCard({ project, href, index = 0 }: LuxuryProjectCardProps) {
  const nextMilestone = project.nextMilestone || project.milestones?.find((m) => m.status === "current")?.title;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.65, delay: Math.min(index * 0.07, 0.45), ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
    >
      <Link href={href} className="lux-card lux-card-glow group flex flex-col overflow-hidden">
        {/* Top accent line */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <div className="flex flex-1 gap-5 p-6">
          <div className="hidden shrink-0 sm:block">
            <LuxuryProgressRing value={project.progress} size={72} strokeWidth={5} />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-[15px] font-semibold leading-snug tracking-tight text-zinc-100 transition group-hover:text-white">
                {project.name}
              </h3>
              <StatusBadge status={project.status} />
            </div>

            <p className="mt-2.5 line-clamp-2 text-[13px] leading-relaxed text-zinc-500">{project.description}</p>

            {nextMilestone && (
              <div className="mt-4 flex items-center gap-2 rounded-lg border border-indigo-500/15 bg-indigo-500/[0.06] px-3 py-2">
                <Flag className="h-3 w-3 shrink-0 text-indigo-400" />
                <span className="truncate text-[11px] text-zinc-400">
                  Next: <span className="font-medium text-indigo-300">{nextMilestone}</span>
                </span>
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 text-[11px] text-zinc-600">
                <span className="flex items-center gap-1">
                  <CalendarDays className="h-3 w-3" />
                  {project.deadline}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  {project.team.length}
                </span>
              </div>

              {/* Team avatars */}
              <div className="flex -space-x-2">
                {project.team.slice(0, 3).map((member, i) => (
                  <span
                    key={member}
                    title={member}
                    className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#0c0c0e] bg-gradient-to-br from-zinc-700 to-zinc-800 text-[9px] font-semibold text-zinc-300"
                    style={{ zIndex: 3 - i }}
                  >
                    {member.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.05] bg-white/[0.01] px-6 py-4">
          <span className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 transition group-hover:text-indigo-300">
            Open command center
            <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
          </span>
          {project.livePreviewUrl && (
            <span
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                window.open(project.livePreviewUrl, "_blank");
              }}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.06] text-zinc-600 transition hover:border-indigo-500/30 hover:text-indigo-300 hover:shadow-[0_0_20px_rgba(99,102,241,0.15)]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </span>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
