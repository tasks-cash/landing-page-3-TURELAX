type Tone = "emerald" | "cyan" | "amber" | "orange" | "rose" | "violet" | "blue" | "slate";

const toneClasses: Record<Tone, string> = {
  emerald: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  cyan: "border-violet-500/30 bg-violet-500/10 text-violet-400",
  amber: "border-amber-500/30 bg-amber-500/10 text-amber-400",
  orange: "border-orange-500/30 bg-orange-500/10 text-orange-400",
  rose: "border-rose-500/30 bg-rose-500/10 text-rose-400",
  violet: "border-violet-500/30 bg-violet-500/10 text-violet-400",
  blue: "border-blue-500/30 bg-blue-500/10 text-blue-400",
  slate: "border-slate-500/30 bg-slate-500/10 text-slate-400",
};

const dotClasses: Record<Tone, string> = {
  emerald: "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]",
  cyan: "bg-violet-400 shadow-[0_0_8px_rgba(124,58,237,0.8)]",
  amber: "bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.8)]",
  orange: "bg-orange-400 shadow-[0_0_8px_rgba(251,146,60,0.8)]",
  rose: "bg-rose-400 shadow-[0_0_8px_rgba(244,63,94,0.8)]",
  violet: "bg-violet-400 shadow-[0_0_8px_rgba(139,92,246,0.8)]",
  blue: "bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.8)]",
  slate: "bg-slate-400",
};

/** Project & order status color map per UX spec */
const statusToneMap: Record<string, Tone> = {
  // Project lifecycle
  planning: "blue",
  design: "violet",
  development: "cyan",
  review: "orange",
  delivered: "emerald",
  cancelled: "rose",
  // General positive
  active: "emerald",
  paid: "emerald",
  completed: "emerald",
  published: "emerald",
  resolved: "emerald",
  online: "emerald",
  approved: "emerald",
  done: "emerald",
  accepted: "blue",
  // In motion
  "in progress": "cyan",
  processing: "cyan",
  open: "cyan",
  sent: "cyan",
  partial: "cyan",
  // Waiting
  pending: "amber",
  "in review": "orange",
  draft: "amber",
  scheduled: "amber",
  awaiting: "amber",
  invited: "amber",
  medium: "amber",
  unpaid: "amber",
  // Info
  new: "blue",
  low: "slate",
  "not started": "slate",
  closed: "slate",
  // Negative
  overdue: "rose",
  failed: "rose",
  urgent: "rose",
  high: "rose",
  suspended: "rose",
};

type StatusBadgeProps = {
  status: string;
  tone?: Tone;
  dot?: boolean;
  className?: string;
  pulse?: boolean;
};

export default function StatusBadge({ status, tone, dot = true, className = "", pulse = false }: StatusBadgeProps) {
  const resolved: Tone = tone ?? statusToneMap[status.toLowerCase()] ?? "slate";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold leading-none transition-all duration-300 ${toneClasses[resolved]} ${className}`}
    >
      {dot && (
        <span
          className={`h-1.5 w-1.5 rounded-full ${dotClasses[resolved]} ${pulse ? "animate-pulse" : ""}`}
        />
      )}
      {status}
    </span>
  );
}
