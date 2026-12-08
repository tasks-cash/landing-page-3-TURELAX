"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { CyberGrid, FloatingOrbs, MotionSection } from "@/components/motion";
import {
  type PageLayout,
  headerDescriptionClass,
  headerTitleClass,
} from "@/lib/layout-widths";

type PageHeaderProps = {
  label: string;
  title: ReactNode;
  description?: string;
  layout?: PageLayout;
};

export default function PageHeader({
  label,
  title,
  description,
  layout = "balanced",
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/5 pt-[9.5rem] pb-20 md:pt-[11.5rem] md:pb-28">
      <CyberGrid parallax />
      <FloatingOrbs count={3} />
      <div className="noise-overlay absolute inset-0" />

      <div className="container-width relative z-10">
        <MotionSection>
          <span className="section-label">
            <Sparkles className="h-3 w-3" />
            {label}
          </span>
        </MotionSection>

        <MotionSection delay={0.1}>
          <h1 className={`hero-title mt-6 text-white ${headerTitleClass[layout]}`}>{title}</h1>
        </MotionSection>

        {description && (
          <MotionSection delay={0.2}>
            <p
              className={`mt-6 text-lg leading-relaxed text-slate-400 md:text-xl ${headerDescriptionClass[layout]}`}
            >
              {description}
            </p>
          </MotionSection>
        )}

        <MotionSection delay={0.3}>
          <motion.div
            className="mt-10 h-1 w-24 rounded-full bg-gradient-to-r from-violet-500 via-purple-500 to-transparent"
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          />
        </MotionSection>
      </div>
    </section>
  );
}
