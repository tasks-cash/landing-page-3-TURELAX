"use client";

import { Loader2 } from "lucide-react";
import { PageHeader } from "@/components/portal";

type PortalPageShellProps = {
  title: string;
  description?: string;
  badge?: string;
  loading?: boolean;
  error?: string | null;
  actions?: React.ReactNode;
  children: React.ReactNode;
};

export default function PortalPageShell({
  title,
  description,
  badge,
  loading,
  error,
  actions,
  children,
}: PortalPageShellProps) {
  if (loading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center text-slate-400">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader title={title} description={description} badge={badge} actions={actions} />
      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">{error}</div>
      )}
      {children}
    </div>
  );
}
