"use client";

import { CalendarClock, Clock } from "lucide-react";
import { FieldShell } from "@/components/portal/FormControls";
import { getFieldClass } from "@/components/portal/FormControls";
import { deadlineState, deadlineLabel, type DeadlineState } from "@/lib/admin/datetime";

/**
 * Date + time picker pair (24-hour). Both fields are fully editable —
 * used for order creation date/time and delivery date/time, including
 * editing after creation. Values are plain `yyyy-MM-dd` / `HH:mm` strings
 * that round-trip exactly.
 */
export function DateTimeField({
  label,
  dateValue,
  timeValue,
  onDateChange,
  onTimeChange,
  error,
  hint,
  required,
  disabled = false,
}: {
  label: string;
  dateValue: string;
  timeValue: string;
  onDateChange: (v: string) => void;
  onTimeChange: (v: string) => void;
  error?: string | null;
  hint?: string;
  required?: boolean;
  disabled?: boolean;
}) {
  return (
    <FieldShell label={label} hint={hint} error={error} required={required}>
      <div className="grid grid-cols-[1.4fr_1fr] gap-2">
        <div className="relative">
          <CalendarClock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="date"
            aria-label={`${label} date`}
            value={dateValue}
            disabled={disabled}
            onChange={(e) => onDateChange(e.target.value)}
            className={getFieldClass(error ? "error" : "default", "pl-9", !!error)}
          />
        </div>
        <div className="relative">
          <Clock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="time"
            aria-label={`${label} time (24h)`}
            value={timeValue}
            disabled={disabled}
            onChange={(e) => onTimeChange(e.target.value)}
            className={getFieldClass(error ? "error" : "default", "pl-9", !!error)}
          />
        </div>
      </div>
    </FieldShell>
  );
}

const DEADLINE_STYLES: Record<DeadlineState, { label: string; cls: string }> = {
  overdue: { label: "Overdue", cls: "border-red-500/40 bg-red-500/15 text-red-300" },
  "due-soon": { label: "Due Soon", cls: "border-amber-500/40 bg-amber-500/15 text-amber-300" },
  "on-track": { label: "On Schedule", cls: "border-emerald-500/40 bg-emerald-500/15 text-emerald-300" },
  done: { label: "Completed", cls: "border-white/10 bg-white/[0.04] text-slate-400" },
  none: { label: "No Deadline", cls: "border-white/10 bg-white/[0.04] text-slate-500" },
};

/** Green / orange / red / grey deadline indicator driven by due date + status. */
export function DeadlineBadge({
  dueDate,
  status,
  withLabel = true,
}: {
  dueDate?: string | null;
  status?: string;
  withLabel?: boolean;
}) {
  const state = deadlineState(dueDate, status);
  const style = DEADLINE_STYLES[state];
  const timeLabel = deadlineLabel(dueDate);
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold ${style.cls}`}
      title={timeLabel}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {withLabel ? `${style.label} · ${timeLabel}` : style.label}
    </span>
  );
}

export function PriorityPill({ priority }: { priority?: string }) {
  const styles: Record<string, string> = {
    urgent: "border-red-500/40 bg-red-500/15 text-red-300",
    high: "border-amber-500/40 bg-amber-500/15 text-amber-300",
    normal: "border-violet-500/30 bg-violet-500/10 text-violet-300",
    low: "border-white/10 bg-white/[0.04] text-slate-400",
  };
  const key = (priority || "normal").toLowerCase();
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-semibold ${styles[key] || styles.normal}`}>
      {priority || "Normal"}
    </span>
  );
}