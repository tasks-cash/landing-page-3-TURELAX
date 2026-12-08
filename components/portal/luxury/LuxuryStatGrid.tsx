"use client";

import type { ReactNode } from "react";
import { LuxuryCard } from "@/components/portal/luxury";

type Stat = {
  label: string;
  value: string;
  hint?: string;
  icon?: ReactNode;
  accent?: ReactNode;
};

type LuxuryStatGridProps = {
  stats: Stat[];
  columns?: 2 | 3 | 4;
};

export default function LuxuryStatGrid({ stats, columns = 3 }: LuxuryStatGridProps) {
  const span = columns === 4 ? "lg:col-span-3" : columns === 2 ? "lg:col-span-6" : "lg:col-span-4";

  return (
    <section className="lux-bento">
      {stats.map((stat, i) => (
        <LuxuryCard key={stat.label} className={`lux-stat ${span}`} delay={0.05 * i}>
          <div className="flex items-start justify-between gap-3">
            <p className="lux-label">{stat.label}</p>
            {stat.icon && (
              <span className="text-zinc-600">{stat.icon}</span>
            )}
          </div>
          <p className="lux-stat-value mt-3 text-zinc-50">{stat.value}</p>
          {(stat.hint || stat.accent) && (
            <p className="mt-2 flex items-center gap-1.5 text-xs text-zinc-600">
              {stat.accent}
              {stat.hint}
            </p>
          )}
        </LuxuryCard>
      ))}
    </section>
  );
}
