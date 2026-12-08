"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  ExternalLink,
  Flag,
  Pencil,
  Wallet,
} from "lucide-react";
import {
  Button,
  FileCard,
  FormSelect,
  MessageBox,
  Modal,
  PageHeader,
  ProgressBar,
  StatusBadge,
  Timeline,
} from "@/components/portal";
import {
  demoConversations,
  demoFiles,
  formatCurrency,
  getClient,
  getProject,
} from "@/lib/data/portal-demo";

const glassCard =
  "rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#171F33]/90 to-[#131A2B]/85 backdrop-blur-xl";

export default function AdminProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const project = getProject(id);
  const client = getClient(project.clientId);

  const [statusModalOpen, setStatusModalOpen] = useState(false);
  const [progress, setProgress] = useState(project.progress);
  const [tasks, setTasks] = useState(project.tasks);

  const completedTasks = tasks.filter((t) => t.done).length;
  const previewMessages = demoConversations[0].messages.slice(-2);
  const projectFiles = demoFiles.slice(0, 4);

  const toggleTask = (taskId: string) =>
    setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t)));

  return (
    <div className="space-y-6">
      <Link
        href="/admin/projects"
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 transition hover:text-violet-300"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to projects
      </Link>

      <PageHeader
        title={project.name}
        description={project.description}
        actions={
          <>
            <Button variant="outline" icon={<ExternalLink className="h-4 w-4" />}>
              Live Preview
            </Button>
            <Button icon={<Pencil className="h-4 w-4" />} onClick={() => setStatusModalOpen(true)}>
              Update Status
            </Button>
          </>
        }
      />

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-wrap items-center gap-3"
      >
        <StatusBadge status={project.status} />
        <Link
          href={`/admin/clients/${project.clientId}`}
          className="inline-flex items-center gap-2 rounded-full border border-violet-500/25 bg-violet-500/10 py-1 pl-1 pr-3 text-xs font-semibold text-violet-300 transition hover:border-violet-400/50 hover:bg-violet-500/15"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-purple-700 text-[8px] font-bold text-white">
            {client.initials}
          </span>
          {project.client}
        </Link>
        <span className="font-mono text-[11px] uppercase tracking-wider text-slate-600">{project.id}</span>
      </motion.div>

      {/* Progress editor */}
      <div className={`${glassCard} p-6`}>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-white">Project Progress</h3>
            <p className="mt-0.5 text-xs text-slate-500">Drag the slider to preview a progress update.</p>
          </div>
          <span className="text-2xl font-bold tracking-tight text-violet-400">{progress}%</span>
        </div>
        <ProgressBar value={progress} />
        <input
          type="range"
          min={0}
          max={100}
          value={progress}
          onChange={(e) => setProgress(Number(e.target.value))}
          className="mt-5 w-full cursor-pointer accent-violet-400"
          aria-label="Progress slider"
        />
        <div className="mt-1 flex justify-between text-[10px] font-medium text-slate-600">
          <span>0%</span>
          <span>50%</span>
          <span>100%</span>
        </div>
      </div>

      {/* Timeline + tasks */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className={`${glassCard} p-6`}>
          <h3 className="mb-5 text-sm font-semibold text-white">Milestones</h3>
          <Timeline items={project.milestones} />
        </div>
        <div className={`${glassCard} p-6`}>
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white">Task Checklist</h3>
            <span className="rounded-full border border-violet-500/25 bg-violet-500/10 px-2.5 py-1 text-[11px] font-semibold text-violet-300">
              {completedTasks}/{tasks.length} completed
            </span>
          </div>
          <ul className="space-y-2.5">
            {tasks.map((task) => (
              <li key={task.id}>
                <button
                  type="button"
                  onClick={() => toggleTask(task.id)}
                  className="flex w-full items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-3 text-left transition hover:border-white/15"
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-all duration-200 ${
                      task.done
                        ? "border-violet-400/60 bg-violet-500/30 text-violet-200 shadow-[0_0_10px_rgba(139,92,246,0.3)]"
                        : "border-white/15 bg-white/[0.03] text-transparent"
                    }`}
                  >
                    <Check className="h-3 w-3" />
                  </span>
                  <span className={`text-xs font-medium ${task.done ? "text-slate-500 line-through" : "text-slate-200"}`}>
                    {task.label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Meta cards: next milestone, budget, dates, client */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className={`${glassCard} relative overflow-hidden p-5`}>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-500/10 to-transparent" />
          <div className="relative">
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-violet-300">
              <Flag className="h-3.5 w-3.5" /> Next milestone
            </p>
            <p className="mt-2.5 text-sm font-semibold leading-snug text-white">{project.nextMilestone}</p>
          </div>
        </div>
        <div className={`${glassCard} p-5`}>
          <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            <Wallet className="h-3.5 w-3.5" /> Budget
          </p>
          <p className="mt-2.5 text-xl font-bold tracking-tight text-white">{formatCurrency(project.budget)}</p>
        </div>
        <div className={`${glassCard} p-5`}>
          <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            <CalendarDays className="h-3.5 w-3.5" /> Dates
          </p>
          <p className="mt-2.5 text-xs text-slate-400">
            Started <span className="font-semibold text-white">{project.startDate}</span>
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Due <span className="font-semibold text-white">{project.deadline}</span>
          </p>
        </div>
        <div className={`${glassCard} p-5`}>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Client</p>
          <div className="mt-3 flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 text-xs font-bold text-white">
              {client.initials}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">{client.company}</p>
              <p className="truncate text-xs text-slate-500">{client.email}</p>
            </div>
          </div>
          <Link
            href={`/admin/clients/${client.id}`}
            className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-violet-400 transition hover:text-violet-300"
          >
            View client <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>

      {/* Notes */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-amber-500/20 bg-gradient-to-br from-amber-500/[0.06] to-[#131A2B]/85 p-6 backdrop-blur-xl">
          <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-amber-400">
            <AlertTriangle className="h-3.5 w-3.5" /> Internal only
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.internalNotes}</p>
        </div>
        <div className={`${glassCard} p-6`}>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Client notes</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">&ldquo;{project.notes}&rdquo;</p>
          <p className="mt-2 text-xs text-slate-600">— {project.client}</p>
        </div>
      </div>

      {/* Files + messages */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <section>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">Project Files</h3>
          <div className="space-y-3">
            {projectFiles.map((file, i) => (
              <FileCard key={file.id} file={file} index={i} />
            ))}
          </div>
        </section>
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Messages</h3>
            <Link
              href="/admin/messages"
              className="flex items-center gap-1 text-xs font-semibold text-violet-400 transition hover:text-violet-300"
            >
              Open inbox <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className={`${glassCard} space-y-4 p-6`}>
            {previewMessages.map((m, i) => (
              <MessageBox key={m.id} message={m} index={i} />
            ))}
          </div>
        </section>
      </div>

      {/* Update status modal */}
      <Modal
        open={statusModalOpen}
        onClose={() => setStatusModalOpen(false)}
        title="Update Project Status"
        description="Change the visible status of this project. (Preview only — nothing is saved.)"
        footer={
          <>
            <Button variant="ghost" onClick={() => setStatusModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setStatusModalOpen(false)}>Save Changes</Button>
          </>
        }
      >
        <FormSelect
          label="Status"
          defaultValue={project.status}
          options={["Planning", "Design", "Development", "Review", "Delivered"]}
          hint="Clients see this status in their portal."
        />
      </Modal>
    </div>
  );
}
