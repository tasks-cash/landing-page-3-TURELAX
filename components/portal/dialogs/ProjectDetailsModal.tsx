"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  CalendarDays,
  Users,
  Wallet,
  ExternalLink,
  FileText,
  Activity,
  StickyNote,
} from "lucide-react";
import PremiumDialog from "./PremiumDialog";
import Button from "../Button";
import StatusBadge from "../StatusBadge";
import ProgressBar from "../ProgressBar";
import Timeline from "../Timeline";
import { clientApi, formatCurrency } from "@/lib/client/api";
import type { DemoProject } from "@/lib/data/portal-demo";

type ProjectDetailsModalProps = {
  open: boolean;
  onClose: () => void;
  projectId: string | null;
};

export default function ProjectDetailsModal({ open, onClose, projectId }: ProjectDetailsModalProps) {
  const [project, setProject] = useState<DemoProject | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open || !projectId) return;
    setLoading(true);
    clientApi
      .getProject(projectId)
      .then((r) => setProject(r.project as DemoProject))
      .finally(() => setLoading(false));
  }, [open, projectId]);

  return (
    <PremiumDialog
      open={open}
      onClose={onClose}
      size="xl"
      title={project?.name ?? "Project Details"}
      description={project ? `${project.status} · ${project.progress}% complete` : "Loading project..."}
      footer={
        <>
          <Button variant="ghost" size="sm" onClick={onClose}>Close</Button>
          {project?.livePreviewUrl && (
            <Button variant="secondary" size="sm" href={project.livePreviewUrl} icon={<ExternalLink className="h-3.5 w-3.5" />}>
              Live Preview
            </Button>
          )}
          {projectId && (
            <Button variant="primary" size="sm" href={`/client/projects/${projectId}`}>
              Full Details
            </Button>
          )}
        </>
      }
    >
      {loading || !project ? (
        <div className="space-y-4 py-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="lux-skeleton h-16 rounded-2xl" />
          ))}
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
              <div className="flex items-center justify-between">
                <StatusBadge status={project.status} />
                <span className="text-2xl font-semibold text-indigo-300">{project.progress}%</span>
              </div>
              <ProgressBar value={project.progress} className="mt-4" showLabel />
            </div>

            <div>
              <h4 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                <Activity className="h-3.5 w-3.5" /> Status Timeline
              </h4>
              <Timeline items={project.milestones ?? []} />
            </div>

            <div>
              <h4 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                <StickyNote className="h-3.5 w-3.5" /> Notes
              </h4>
              <p className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 text-sm leading-relaxed text-zinc-400">
                {project.notes || project.description || "No notes yet."}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {[
              { icon: CalendarDays, label: "Deadline", value: project.deadline || "TBD" },
              { icon: Wallet, label: "Budget", value: formatCurrency(project.budget) },
              { icon: Users, label: "Team", value: `${project.team.length} members` },
            ].map((item) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4"
              >
                <item.icon className="h-4 w-4 text-indigo-400" />
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-zinc-600">{item.label}</p>
                  <p className="text-sm font-medium text-zinc-200">{item.value}</p>
                </div>
              </motion.div>
            ))}

            <div>
              <p className="mb-2 text-[10px] uppercase tracking-wider text-zinc-600">Team Members</p>
              <div className="flex flex-wrap gap-2">
                {project.team.map((member) => (
                  <span key={member} className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-xs text-zinc-400">
                    {member}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 flex items-center gap-2 text-[10px] uppercase tracking-wider text-zinc-600">
                <FileText className="h-3 w-3" /> Activity
              </p>
              <ul className="space-y-2">
                {(project.tasks ?? []).slice(0, 4).map((t) => (
                  <li key={t.id} className="flex items-center gap-2 text-xs text-zinc-500">
                    <span className={`h-1.5 w-1.5 rounded-full ${t.done ? "bg-emerald-400" : "bg-zinc-600"}`} />
                    {t.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </PremiumDialog>
  );
}
