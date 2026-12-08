"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";

type PricingCardProps = {
  name: string;
  price: number | null;
  period: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
  href?: string;
  savings?: string;
};

export default function PricingCard({
  name,
  price,
  period,
  description,
  features,
  cta,
  highlighted = false,
  href = "/request-quote",
  savings,
}: PricingCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`premium-card premium-spotlight relative flex h-full flex-col overflow-hidden p-8 transition-shadow duration-500 hover:shadow-[0_0_48px_rgba(167,139,250,0.1)] ${
        highlighted ? "ring-1 ring-violet-400/30" : ""
      }`}
    >
      {highlighted && (
        <>
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet-400/10 blur-3xl" />
          <span className="relative mb-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-400/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-violet-300">
            <Sparkles className="h-3 w-3" />
            Most Popular
          </span>
        </>
      )}

      <h3 className="premium-display text-xl text-white">{name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">{description}</p>

      <div className="mt-8">
        {price !== null ? (
          <div className="flex items-baseline gap-1">
            <span className="premium-display text-4xl text-white">€{price.toLocaleString()}</span>
            <span className="text-sm text-slate-500">/ {period}</span>
          </div>
        ) : (
          <p className="premium-display text-3xl text-white">Custom</p>
        )}
        {savings && (
          <p className="mt-2 text-xs font-medium text-emerald-400">{savings}</p>
        )}
      </div>

      <ul className="mt-8 flex-1 space-y-3.5">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm text-slate-400">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/10">
              <Check className="h-3 w-3 text-emerald-400" />
            </span>
            {f}
          </li>
        ))}
      </ul>

      <Link
        href={href}
        className={`mt-8 block rounded-xl py-3.5 text-center text-sm font-semibold transition-all duration-300 ${
          highlighted
            ? "premium-btn premium-btn-primary"
            : "premium-btn premium-btn-secondary"
        }`}
      >
        {cta}
      </Link>
    </motion.div>
  );
}
