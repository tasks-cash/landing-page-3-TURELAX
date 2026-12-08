"use client";

import type { ReactNode } from "react";
import { LuxuryPageHeader, LuxuryLoader, LuxuryErrorState } from "@/components/portal/luxury";

type ClientLuxuryShellProps = {
  label?: string;
  title: string;
  description?: string;
  badge?: string;
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  actions?: ReactNode;
  children: ReactNode;
};

export default function ClientLuxuryShell({
  label,
  title,
  description,
  badge,
  loading,
  error,
  onRetry,
  actions,
  children,
}: ClientLuxuryShellProps) {
  if (loading) return <LuxuryLoader />;

  return (
    <div className="lux-stagger space-y-10">
      <LuxuryPageHeader label={label} title={title} description={description} badge={badge} actions={actions} />
      {error && <LuxuryErrorState message={error} onRetry={onRetry} />}
      {children}
    </div>
  );
}
