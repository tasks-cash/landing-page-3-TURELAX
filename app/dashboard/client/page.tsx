"use client";

import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatCard from "@/components/dashboard/StatCard";
import { MotionSection } from "@/components/motion";
import { Clock, CheckCircle2, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

const projects = [
  { name: "Enterprise AI Platform", progress: 78, status: "In Progress", due: "Jul 15, 2026" },
  { name: "Cloud Migration Phase 2", progress: 45, status: "In Progress", due: "Aug 30, 2026" },
  { name: "Security Audit", progress: 100, status: "Completed", due: "May 20, 2026" },
];

const activity = [
  { action: "Design mockups uploaded", time: "2 hours ago", icon: CheckCircle2 },
  { action: "Milestone 3 approved", time: "5 hours ago", icon: CheckCircle2 },
  { action: "Invoice #1042 issued", time: "1 day ago", icon: AlertCircle },
  { action: "Team meeting scheduled", time: "2 days ago", icon: Clock },
];

export default function ClientDashboardPage() {
  return (
    <>
      <DashboardHeader title="Dashboard" subtitle="Welcome back, John" />
      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Active Projects" value="3" change="+1 this month" trend="up" index={0} />
          <StatCard label="Completed Tasks" value="47" change="12 this week" trend="up" index={1} />
          <StatCard label="Pending Invoices" value="$24,500" change="1 invoice" index={2} />
          <StatCard label="Messages" value="5" change="2 unread" index={3} />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500">Active Projects</h2>
            <div className="space-y-4">
              {projects.map((project, i) => (
                <MotionSection key={project.name} delay={i * 0.08}>
                  <motion.div
                    whileHover={{ y: -2 }}
                    className="glass-card glass-card-hover p-5"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium text-white">{project.name}</h3>
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        project.status === "Completed" ? "bg-emerald-500/10 text-emerald-400" : "bg-violet-500/10 text-violet-400"
                      }`}>
                        {project.status}
                      </span>
                    </div>
                    <div className="mt-4">
                      <div className="flex justify-between text-xs text-slate-500">
                        <span>Progress</span>
                        <span>{project.progress}%</span>
                      </div>
                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/5">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${project.progress}%` }}
                          transition={{ duration: 1, delay: 0.3 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-purple-500"
                        />
                      </div>
                    </div>
                    <p className="mt-3 text-xs text-slate-500">Due: {project.due}</p>
                  </motion.div>
                </MotionSection>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500">Activity Feed</h2>
            <MotionSection delay={0.2}>
              <div className="glass-card divide-y divide-white/5 overflow-hidden">
                {activity.map((item, i) => (
                  <motion.div
                    key={item.action}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.08 }}
                    className="flex items-start gap-3 p-4 transition hover:bg-white/[0.02]"
                  >
                    <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                    <div>
                      <p className="text-sm text-white">{item.action}</p>
                      <p className="text-xs text-slate-500">{item.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </MotionSection>
          </div>
        </div>
      </div>
    </>
  );
}
