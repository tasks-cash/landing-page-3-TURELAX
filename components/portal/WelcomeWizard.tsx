"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, X, LayoutDashboard, FolderKanban, CreditCard, Headphones } from "lucide-react";
import Link from "next/link";

const STEPS = [
  {
    icon: LayoutDashboard,
    title: "Welcome to Your Portal",
    description: "Your enterprise command center for projects, billing, files, and team collaboration.",
  },
  {
    icon: FolderKanban,
    title: "Track Every Project",
    description: "Monitor milestones, roadmaps, updates, and deliverables in real time.",
  },
  {
    icon: CreditCard,
    title: "Billing & Contracts",
    description: "Invoices, payments, agreements, and billing history — all in one place.",
  },
  {
    icon: Headphones,
    title: "White-Glove Support",
    description: "Open tickets, browse the knowledge base, or book a call with your team.",
  },
];

const STORAGE_KEY = "sana_client_wizard_done";

export default function WelcomeWizard() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!localStorage.getItem(STORAGE_KEY)) setOpen(true);
  }, []);

  function finish() {
    localStorage.setItem(STORAGE_KEY, "1");
    setOpen(false);
  }

  const current = STEPS[step];
  const Icon = current.icon;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg overflow-hidden rounded-[24px] border border-white/[0.1] bg-gradient-to-br from-[#171F33]/95 to-[#131A2B]/98 p-8 shadow-[0_0_80px_rgba(99,102,241,0.15)]"
          >
            <button
              type="button"
              onClick={finish}
              className="absolute right-4 top-4 rounded-lg p-2 text-zinc-500 transition hover:bg-white/[0.05] hover:text-zinc-300"
              aria-label="Close wizard"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
              Client Onboarding
            </div>

            <motion.div
              key={step}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              className="text-center"
            >
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-indigo-500/25 bg-indigo-500/10 text-indigo-400">
                <Icon className="h-8 w-8" />
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-white">{current.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-500">{current.description}</p>
            </motion.div>

            <div className="mt-8 flex justify-center gap-2">
              {STEPS.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-full transition-all ${i === step ? "w-8 bg-indigo-400" : "w-1.5 bg-white/10"}`}
                />
              ))}
            </div>

            <div className="mt-8 flex gap-3">
              {step > 0 && (
                <button type="button" onClick={() => setStep((s) => s - 1)} className="lux-btn-ghost flex-1">
                  Back
                </button>
              )}
              {step < STEPS.length - 1 ? (
                <button type="button" onClick={() => setStep((s) => s + 1)} className="lux-btn-primary flex-1">
                  Continue
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <Link href="/client/new-project" onClick={finish} className="lux-btn-primary flex-1 justify-center">
                  Start a Project
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
