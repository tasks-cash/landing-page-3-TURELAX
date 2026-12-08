"use client";

import { motion } from "framer-motion";
import { Bell, Construction, Sparkles } from "lucide-react";

type ServicesComingSoonProps = {
  /** Use compact layout for inline home section */
  variant?: "section" | "page";
};

export default function ServicesComingSoon({ variant = "section" }: ServicesComingSoonProps) {
  const isPage = variant === "page";

  return (
    <div className={isPage ? "mx-auto max-w-xl" : "mx-auto max-w-2xl"}>
      <motion.div
        initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="home-glass relative overflow-hidden rounded-2xl border border-violet-400/15 p-8 text-center md:p-12"
      >
        {/* Ambient glow */}
        <div
          className="pointer-events-none absolute -left-20 -top-20 h-48 w-48 rounded-full bg-violet-400/10 blur-[80px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-16 -right-16 h-40 w-40 rounded-full bg-purple-500/10 blur-[70px]"
          aria-hidden="true"
        />

        <div className="relative z-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/25 bg-gradient-to-br from-violet-400/20 to-purple-500/15 shadow-[0_0_32px_rgba(167,139,250,0.15)]">
            <Construction className="h-6 w-6 text-violet-300" strokeWidth={1.5} />
          </div>

          <span className="home-label mx-auto mt-6 w-fit">
            <Sparkles className="h-3.5 w-3.5" />
            Services
          </span>

          <h2 className={`home-title mt-5 ${isPage ? "text-4xl md:text-5xl" : "text-3xl md:text-4xl"}`}>
            <span className="home-gradient-text">Coming Soon</span>
          </h2>

          <p className="home-desc mx-auto mt-4 max-w-md text-base text-slate-400">
            We are actively building this feature for{" "}
            <span className="font-medium text-violet-300/90">SANA Digital</span>
          </p>

          <div className="mx-auto mt-8 max-w-sm rounded-xl border border-white/[0.06] bg-white/[0.02] px-5 py-4">
            <p className="text-xs leading-relaxed text-slate-500">
              Our service catalog, pricing, and booking flow are in development. Check back soon for
              the full experience.
            </p>
          </div>

          <button
            type="button"
            disabled
            aria-disabled="true"
            title="Notifications will be available when services launch"
            className="home-btn-secondary mx-auto mt-8 inline-flex cursor-not-allowed items-center gap-2 opacity-50"
          >
            <Bell className="h-4 w-4" />
            Notify me when available
          </button>

          <p className="mt-3 text-[11px] text-slate-600">Available at launch — sign-up coming soon</p>
        </div>
      </motion.div>
    </div>
  );
}
