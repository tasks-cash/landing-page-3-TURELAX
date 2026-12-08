"use client";

import { motion } from "framer-motion";

/**
 * Lightweight SVG chart kit — no external chart dependencies.
 * Handles empty datasets with a clear empty state.
 */

export type ChartDatum = { label: string; value: number; value2?: number };

const glassCard =
  "rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#171F33]/90 to-[#131A2B]/85 backdrop-blur-xl";

function EmptyState({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className={`${glassCard} flex h-full min-h-[260px] flex-col items-center justify-center p-8 text-center`}>
      <p className="text-sm font-semibold text-slate-400">{title}</p>
      {subtitle && <p className="mt-1.5 text-xs text-slate-600">{subtitle}</p>}
    </div>
  );
}

function hasData(data: ChartDatum[]) {
  return data.length > 0 && data.some((d) => d.value !== 0 || (d.value2 ?? 0) !== 0);
}

export function BarChart({
  data,
  title,
  subtitle,
  className = "",
  color = "#7C3AED",
  formatValue = (v) => String(v),
  currency = "",
}: {
  data: ChartDatum[];
  title?: string;
  subtitle?: string;
  className?: string;
  color?: string;
  formatValue?: (v: number) => string;
  currency?: string;
}) {
  if (!hasData(data)) {
    return (
      <div className={className}>
        <EmptyState title={title || "Chart"} subtitle="No data recorded yet." />
      </div>
    );
  }
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className={`${glassCard} p-6 ${className}`}>
      {title && <h3 className="text-sm font-semibold text-white">{title}</h3>}
      {subtitle && <p className="mt-1 text-xs text-slate-500">{subtitle}</p>}
      <div className="mt-6 flex h-[220px] items-end gap-1.5">
        {data.map((d, i) => (
          <div
            key={`${d.label}-${i}`}
            className="group flex h-full flex-1 flex-col items-center justify-end gap-2"
            title={`${d.label}: ${formatValue(d.value)}${currency ? ` ${currency}` : ""}`}
          >
            <span className="text-[9px] font-medium text-slate-500 opacity-0 transition group-hover:opacity-100">
              {formatValue(d.value)}
            </span>
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: `${Math.max((d.value / max) * 100, 2)}%` }}
              transition={{ duration: 0.6, delay: i * 0.03, ease: [0.16, 1, 0.3, 1] }}
              className="w-full rounded-t-md transition-opacity group-hover:opacity-80"
              style={{ background: `linear-gradient(180deg, ${color}, ${color}55)` }}
            />
            <span className="w-full truncate text-center text-[9px] text-slate-600">{d.label}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export function LineChart({
  data,
  title,
  subtitle,
  className = "",
  color = "#A855F7",
  formatValue = (v) => String(v),
  currency = "",
}: {
  data: ChartDatum[];
  title?: string;
  subtitle?: string;
  className?: string;
  color?: string;
  formatValue?: (v: number) => string;
  currency?: string;
}) {
  if (!hasData(data)) {
    return (
      <div className={className}>
        <EmptyState title={title || "Chart"} subtitle="No data recorded yet." />
      </div>
    );
  }
  const w = 640;
  const h = 220;
  const pad = { l: 8, r: 8, t: 12, b: 26 };
  const max = Math.max(...data.map((d) => d.value), 1);
  const min = Math.min(...data.map((d) => d.value), 0);
  const span = max - min || 1;
  const x = (i: number) => pad.l + (i / Math.max(data.length - 1, 1)) * (w - pad.l - pad.r);
  const y = (v: number) => pad.t + (1 - (v - min) / span) * (h - pad.t - pad.b);
  const line = data.map((d, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(" ");
  const area = `${line} L${x(data.length - 1).toFixed(1)},${h - pad.b} L${x(0).toFixed(1)},${h - pad.b} Z`;
  const gradId = `line-fill-${color.replace("#", "")}`;

  return (
    <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className={`${glassCard} p-6 ${className}`}>
      {title && <h3 className="text-sm font-semibold text-white">{title}</h3>}
      {subtitle && <p className="mt-1 text-xs text-slate-500">{subtitle}</p>}
      <svg viewBox={`0 0 ${w} ${h}`} className="mt-4 w-full" role="img" aria-label={title || "chart"}>
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.35" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75, 1].map((t) => (
          <line
            key={t}
            x1={pad.l}
            x2={w - pad.r}
            y1={pad.t + t * (h - pad.t - pad.b)}
            y2={pad.t + t * (h - pad.t - pad.b)}
            stroke="rgba(255,255,255,0.05)"
          />
        ))}
        <path d={area} fill={`url(#${gradId})`} />
        <path d={line} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
        {data.map((d, i) => (
          <g key={`${d.label}-${i}`}>
            <title>{`${d.label}: ${formatValue(d.value)}${currency ? ` ${currency}` : ""}`}</title>
            <circle cx={x(i)} cy={y(d.value)} r={4} fill={color} stroke="#0F1524" strokeWidth={2} />
            {i % Math.ceil(data.length / 12) === 0 && (
              <text x={x(i)} y={h - 6} textAnchor="middle" fontSize="10" fill="#64748B">
                {d.label}
              </text>
            )}
          </g>
        ))}
      </svg>
    </motion.div>
  );
}

export function ComparisonChart({
  data,
  title,
  subtitle,
  className = "",
  series = [
    { key: "value" as const, label: "Order Value", color: "#7C3AED" },
    { key: "value2" as const, label: "Payments Received", color: "#F59E0B" },
  ],
  formatValue = (v) => String(v),
  currency = "",
}: {
  data: ChartDatum[];
  title?: string;
  subtitle?: string;
  className?: string;
  series?: { key: "value" | "value2"; label: string; color: string }[];
  formatValue?: (v: number) => string;
  currency?: string;
}) {
  if (!hasData(data)) {
    return (
      <div className={className}>
        <EmptyState title={title || "Chart"} subtitle="No data recorded yet." />
      </div>
    );
  }
  const max = Math.max(...data.map((x) => Math.max(x.value, x.value2 ?? 0)), 1);
  return (
    <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className={`${glassCard} p-6 ${className}`}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          {title && <h3 className="text-sm font-semibold text-white">{title}</h3>}
          {subtitle && <p className="mt-1 text-xs text-slate-500">{subtitle}</p>}
        </div>
        <div className="flex flex-wrap gap-3">
          {series.map((s) => (
            <span key={s.key} className="flex items-center gap-1.5 text-[10px] text-slate-400">
              <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
              {s.label}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-6 flex h-[220px] items-end gap-1.5">
        {data.map((d, i) => (
          <div
            key={`${d.label}-${i}`}
            className="flex h-full flex-1 items-end justify-center gap-[3px]"
            title={`${d.label}: ${series.map((s) => `${s.label} ${formatValue(d[s.key] ?? 0)}${currency ? ` ${currency}` : ""}`).join(" · ")}`}
          >
            {series.map((s) => (
              <motion.div
                key={s.key}
                initial={{ height: 0 }}
                animate={{ height: `${Math.max(((d[s.key] ?? 0) / max) * 100, 2)}%` }}
                transition={{ duration: 0.6, delay: i * 0.03 }}
                className="w-full max-w-[10px] rounded-t-sm"
                style={{ background: `linear-gradient(180deg, ${s.color}, ${s.color}55)` }}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-1.5">
        {data.map((d, i) => (
          <span key={`${d.label}-${i}`} className="flex-1 truncate text-center text-[9px] text-slate-600">
            {d.label}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

const DONUT_COLORS = ["#7C3AED", "#A855F7", "#EC4899", "#F59E0B", "#34D399", "#60A5FA", "#F87171", "#94A3B8"];

export function DonutChart({
  data,
  title,
  subtitle,
  className = "",
  formatValue = (v) => String(v),
}: {
  data: ChartDatum[];
  title?: string;
  subtitle?: string;
  className?: string;
  formatValue?: (v: number) => string;
}) {
  const total = data.reduce((s, d) => s + d.value, 0);
  if (total === 0) {
    return (
      <div className={className}>
        <EmptyState title={title || "Chart"} subtitle="No data recorded yet." />
      </div>
    );
  }
  const R = 70;
  const C = 2 * Math.PI * R;
  let offset = 0;
  return (
    <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className={`${glassCard} p-6 ${className}`}>
      {title && <h3 className="text-sm font-semibold text-white">{title}</h3>}
      {subtitle && <p className="mt-1 text-xs text-slate-500">{subtitle}</p>}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-6">
        <svg viewBox="0 0 180 180" className="h-[160px] w-[160px]" role="img" aria-label={title || "chart"}>
          {data.map((d, i) => {
            const frac = d.value / total;
            const el = (
              <circle
                key={`${d.label}-${i}`}
                cx="90"
                cy="90"
                r={R}
                fill="none"
                stroke={DONUT_COLORS[i % DONUT_COLORS.length]}
                strokeWidth="22"
                strokeDasharray={`${frac * C} ${C}`}
                strokeDashoffset={-offset * C}
                transform="rotate(-90 90 90)"
                aria-label={`${d.label}: ${formatValue(d.value)}`}
              />
            );
            offset += frac;
            return el;
          })}
          <text x="90" y="86" textAnchor="middle" fontSize="20" fontWeight="700" fill="#F8FAFC">
            {formatValue(total)}
          </text>
          <text x="90" y="104" textAnchor="middle" fontSize="9" fill="#64748B">
            TOTAL
          </text>
        </svg>
        <ul className="space-y-2">
          {data.map((d, i) => (
            <li key={`${d.label}-${i}`} className="flex items-center gap-2 text-xs text-slate-400">
              <span className="h-2 w-2 rounded-full" style={{ background: DONUT_COLORS[i % DONUT_COLORS.length] }} />
              <span className="min-w-[110px]">{d.label}</span>
              <span className="font-semibold text-white">{formatValue(d.value)}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export function HorizontalBarChart({
  data,
  title,
  subtitle,
  className = "",
  color = "#EC4899",
  formatValue = (v) => String(v),
}: {
  data: ChartDatum[];
  title?: string;
  subtitle?: string;
  className?: string;
  color?: string;
  formatValue?: (v: number) => string;
}) {
  if (!hasData(data)) {
    return (
      <div className={className}>
        <EmptyState title={title || "Chart"} subtitle="No data recorded yet." />
      </div>
    );
  }
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className={`${glassCard} p-6 ${className}`}>
      {title && <h3 className="text-sm font-semibold text-white">{title}</h3>}
      {subtitle && <p className="mt-1 text-xs text-slate-500">{subtitle}</p>}
      <ul className="mt-5 space-y-3">
        {data.map((d, i) => (
          <li key={`${d.label}-${i}`} title={`${d.label}: ${formatValue(d.value)}`}>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">{d.label}</span>
              <span className="font-semibold text-white">{formatValue(d.value)}</span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/[0.06]">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.max((d.value / max) * 100, 3)}%` }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                className="h-full rounded-full"
                style={{ background: `linear-gradient(90deg, ${color}, ${color}88)` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}