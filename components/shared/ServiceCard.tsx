"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Clock, DollarSign } from "lucide-react";

type ServiceCardProps = {
  title: string;
  description: string;
  href: string;
  icon?: LucideIcon;
  features?: string[];
  startingPrice?: string;
  timeline?: string;
  ctaLabel?: string;
};

export default function ServiceCard({
  title,
  description,
  href,
  icon: Icon,
  features,
  startingPrice,
  timeline,
  ctaLabel = "Learn more",
}: ServiceCardProps) {
  return (
    <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.3 }}>
      <Link
        href={href}
        className="group flex h-full flex-col rounded-2xl border border-[rgba(124,58,237,0.18)] bg-gradient-to-br from-[#1A2236]/95 to-[#0F1524]/90 p-6 backdrop-blur-xl transition-all duration-300 hover:border-[rgba(124,58,237,0.35)] hover:shadow-[0_24px_48px_rgba(0,0,0,0.4),0_0_40px_rgba(124,58,237,0.08)]"
      >
        {Icon && (
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[rgba(124,58,237,0.25)] bg-[rgba(124,58,237,0.08)] text-[#7C3AED] transition-transform duration-300 group-hover:scale-110">
            <Icon className="h-5 w-5" />
          </div>
        )}
        <h3 className="mt-4 text-lg font-bold text-[#F8FAFC] group-hover:text-[#7C3AED] transition-colors">
          {title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#94A3B8]">{description}</p>
        {features && features.length > 0 && (
          <ul className="mt-4 space-y-1.5">
            {features.slice(0, 3).map((f) => (
              <li key={f} className="flex items-center gap-2 text-xs text-[#94A3B8]">
                <span className="h-1 w-1 rounded-full bg-[#7C3AED]" />
                {f}
              </li>
            ))}
          </ul>
        )}
        {(startingPrice || timeline) && (
          <div className="mt-4 flex flex-wrap gap-3 border-t border-[rgba(124,58,237,0.1)] pt-4 text-xs text-[#94A3B8]">
            {startingPrice && (
              <span className="flex items-center gap-1">
                <DollarSign className="h-3 w-3 text-[#7C3AED]" />
                {startingPrice}
              </span>
            )}
            {timeline && (
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3 text-[#EC4899]" />
                {timeline}
              </span>
            )}
          </div>
        )}
        <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[#7C3AED]">
          {ctaLabel} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </span>
      </Link>
    </motion.div>
  );
}
