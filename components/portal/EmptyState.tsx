"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import {
  Inbox,
  Sparkles,
  Search,
  Plus,
  FolderKanban,
  MessageSquare,
  Receipt,
  Bell,
  FolderOpen,
  LifeBuoy,
} from "lucide-react";

export type EmptyStatePreset =
  | "no-projects"
  | "no-messages"
  | "no-invoices"
  | "no-notifications"
  | "no-files"
  | "no-tickets";

type EmptyStateProps = {
  icon?: ReactNode;
  title?: string;
  description?: string;
  action?: ReactNode;
  className?: string;
  variant?: "default" | "search" | "create";
  preset?: EmptyStatePreset;
};

const presetConfig: Record<
  EmptyStatePreset,
  { title: string; description: string; icon: ReactNode; variant: "default" | "create" }
> = {
  "no-projects": {
    title: "No Projects Yet",
    description: "Start your first project to track milestones, files, and team collaboration in one place.",
    icon: <FolderKanban className="h-7 w-7" />,
    variant: "create",
  },
  "no-messages": {
    title: "No Messages",
    description: "When your project team reaches out, every conversation will appear here.",
    icon: <MessageSquare className="h-7 w-7" />,
    variant: "default",
  },
  "no-invoices": {
    title: "No Invoices",
    description: "Your billing history will appear here once services are invoiced.",
    icon: <Receipt className="h-7 w-7" />,
    variant: "default",
  },
  "no-notifications": {
    title: "No Notifications",
    description: "You're all caught up. Updates about projects, payments, and support will land here.",
    icon: <Bell className="h-7 w-7" />,
    variant: "default",
  },
  "no-files": {
    title: "No Files",
    description: "Upload project briefs, brand assets, or deliverables to build your digital vault.",
    icon: <FolderOpen className="h-7 w-7" />,
    variant: "create",
  },
  "no-tickets": {
    title: "No Support Tickets",
    description: "Need help? Open a ticket and our team will respond with white-glove support.",
    icon: <LifeBuoy className="h-7 w-7" />,
    variant: "create",
  },
};

const variantIcons = {
  default: Inbox,
  search: Search,
  create: Plus,
};

export default function EmptyState({
  icon,
  title,
  description,
  action,
  className = "",
  variant = "default",
  preset,
}: EmptyStateProps) {
  const presetData = preset ? presetConfig[preset] : null;
  const resolvedTitle = title ?? presetData?.title ?? "Nothing here yet";
  const resolvedDescription = description ?? presetData?.description;
  const resolvedVariant = presetData?.variant ?? variant;
  const resolvedIcon = icon ?? presetData?.icon;
  const DefaultIcon = variantIcons[resolvedVariant === "create" ? "create" : resolvedVariant === "search" ? "search" : "default"];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`relative flex flex-col items-center justify-center overflow-hidden rounded-[24px] border border-dashed px-6 py-16 text-center ${className}`}
      style={{
        borderColor: "var(--empty-border, rgba(255, 255, 255, 0.08))",
        background:
          "var(--empty-bg, radial-gradient(ellipse at 50% 0%, rgba(129, 140, 248, 0.08), transparent 55%), radial-gradient(ellipse at 80% 100%, rgba(167, 139, 250, 0.04), transparent 50%))",
      }}
    >
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative flex h-16 w-16 items-center justify-center rounded-[20px] border border-indigo-500/25 bg-indigo-500/[0.08] text-indigo-400 shadow-[0_0_40px_rgba(129,140,248,0.12)]"
      >
        {resolvedIcon ?? (resolvedVariant === "create" ? <Sparkles className="h-7 w-7" /> : <DefaultIcon className="h-7 w-7" />)}
      </motion.div>
      <h3 className="relative mt-5 text-base font-semibold tracking-tight text-zinc-100">{resolvedTitle}</h3>
      {resolvedDescription && (
        <p className="relative mt-2 max-w-md text-sm leading-relaxed text-zinc-600">{resolvedDescription}</p>
      )}
      {action && <div className="relative mt-6">{action}</div>}
    </motion.div>
  );
}
