"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Loader2, Shield, CheckCircle2, User, Building2, Lock } from "lucide-react";
import CompanyLogo from "@/components/shared/CompanyLogo";
import AuthPageBackground from "@/components/auth/AuthPageBackground";
import LoginHeroPanel from "@/components/auth/LoginHeroPanel";
import { t } from "@/lib/i18n/shared";
import useLocale from "@/components/turelax/useLocale";
import PasswordField from "@/components/ui/PasswordField";
import { useToast } from "@/components/ui/Toast";
import { GlowBorderCard, MotionSection } from "@/components/motion";
import { footerNav } from "@/lib/config/navigation";
import {
  validateEmail, validateRequired, validatePassword, validateConfirmPassword,
  validatePhone, focusFirstInvalid,
} from "@/lib/validation/form";

const countries = [
  "France", "Belgium", "Switzerland", "Germany", "Spain", "Italy",
  "United Kingdom", "United States", "Canada", "Other",
];

const STEPS = [
  { id: 0, label: "auth.stepProfile", icon: User },
  { id: 1, label: "auth.stepCompany", icon: Building2 },
  { id: 2, label: "auth.stepSecurity", icon: Lock },
];

type Errors = Record<string, string | null>;

export default function RegisterPage() {
  const router = useRouter();
  const toast = useToast();
  const locale = useLocale();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const refs = useRef<Record<string, HTMLElement | null>>({});
  const [form, setForm] = useState({
    name: "", email: "", phone: "", company: "", country: "France",
    password: "", confirmPassword: "", terms: false,
  });

  function updateField(field: keyof typeof form, value: string | boolean) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (submitted && typeof value === "string") {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  }

  function validateStep(s: number): Errors {
    if (s === 0) return { name: validateRequired(form.name, "Full name"), email: validateEmail(form.email), phone: validatePhone(form.phone) };
    if (s === 1) return { company: validateRequired(form.company, "Company name") };
    return {
      password: validatePassword(form.password),
      confirmPassword: validateConfirmPassword(form.password, form.confirmPassword),
      terms: form.terms ? null : "You must accept the terms to continue",
    };
  }

  function nextStep() {
    setSubmitted(true);
    const next = validateStep(step);
    setErrors(next);
    if (Object.values(next).some(Boolean)) {
      toast.error(t(locale, "auth.fixFields"));
      focusFirstInvalid(refs.current);
      return;
    }
    setSubmitted(false);
    setStep((s) => Math.min(s + 1, 2));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    const next = validateStep(2);
    setErrors(next);
    if (Object.values(next).some(Boolean)) {
      toast.error(t(locale, "auth.fixFields"));
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST", headers: { "Content-Type": "application/json" },
        credentials: "include", body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(t(locale, "auth.registerFailed"), data.error || t(locale, "forms.error"));
        setLoading(false);
        return;
      }
      setSuccess(true);
      toast.success(t(locale, "auth.accountCreated"), t(locale, "auth.welcomePortal"));
      window.setTimeout(() => {
        router.push(data.redirectTo || "/client/dashboard");
        router.refresh();
      }, 800);
    } catch {
      toast.error(t(locale, "auth.registerFailed"), t(locale, "forms.error"));
      setLoading(false);
    }
  }

  const cgv = footerNav.legal.find((l) => l.href === "/legal/cgv");
  const privacy = footerNav.legal.find((l) => l.href === "/legal/confidentialite");

  return (
    <AuthPageBackground premium>
      <div className="login-page-split min-h-screen lg:grid lg:grid-cols-2">
        <LoginHeroPanel />
        <div className="relative flex items-center justify-center border-t border-black/[0.06] px-6 py-16 lg:border-l lg:border-t-0 lg:py-12">
          <div className="relative z-10 w-full max-w-md">
            <CompanyLogo variant="auth" className="mb-6 lg:hidden" />

            <h2 className="font-display text-3xl text-ink">{t(locale, "auth.titleRegister")}</h2>
            <p className="tx-small mt-2">{t(locale, "auth.textRegister")}</p>

            <div className="mt-8 flex items-center gap-2">
              {STEPS.map((s, i) => (
                <div key={s.id} className="flex flex-1 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => i < step && setStep(i)}
                    className={`flex flex-1 items-center justify-center gap-2 rounded-lg border py-2.5 text-xs font-semibold transition-all ${
                      i === step
                        ? "border-ink bg-ink text-paper"
                        : i < step
                          ? "border-forest/30 bg-forest/[0.06] text-forest"
                          : "border-black/10 bg-white text-muted"
                    }`}
                  >
                    {i < step ? <CheckCircle2 className="h-3.5 w-3.5" /> : <s.icon className="h-3.5 w-3.5" />}
                    <span className="hidden sm:inline">{t(locale, s.label)}</span>
                  </button>
                  {i < STEPS.length - 1 && <div className="h-px w-2 bg-black/10" />}
                </div>
              ))}
            </div>

            <div className="mt-4 h-1 overflow-hidden rounded-full bg-black/[0.06]">
              <motion.div
                className="h-full rounded-full bg-sand"
                animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>

            {success ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-8 py-8 text-center"
              >
                <CheckCircle2 className="mx-auto h-14 w-14 text-forest" />
                <p className="mt-4 font-display text-2xl text-ink">{t(locale, "auth.accountCreated")}</p>
                <p className="tx-small mt-1">{t(locale, "auth.welcomePortal")}</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8" noValidate>
                <AnimatePresence mode="wait">
                  {step === 0 && (
                    <motion.div key="step0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                      <label className="block">
                        <span className="tx-label">{t(locale, "auth.fullName")} *</span>
                        <input ref={(el) => { refs.current.name = el; }} className="tx-input" placeholder={t(locale, "auth.fullName")} value={form.name} onChange={(e) => updateField("name", e.target.value)} disabled={loading} />
                        {submitted && errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
                      </label>
                      <label className="block">
                        <span className="tx-label">{t(locale, "forms.email")} *</span>
                        <input ref={(el) => { refs.current.email = el; }} type="email" className="tx-input" placeholder="vous@entreprise.com" value={form.email} onChange={(e) => updateField("email", e.target.value)} disabled={loading} />
                        {submitted && errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
                      </label>
                      <label className="block">
                        <span className="tx-label">{t(locale, "forms.phone")}</span>
                        <input className="tx-input" placeholder="+33 7 51 19 28 90" value={form.phone} onChange={(e) => updateField("phone", e.target.value)} disabled={loading} />
                      </label>
                    </motion.div>
                  )}
                  {step === 1 && (
                    <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                      <label className="block">
                        <span className="tx-label">{t(locale, "forms.company")} *</span>
                        <input ref={(el) => { refs.current.company = el; }} className="tx-input" placeholder={t(locale, "forms.company")} value={form.company} onChange={(e) => updateField("company", e.target.value)} disabled={loading} />
                        {submitted && errors.company && <p className="mt-1 text-xs text-red-700">{errors.company}</p>}
                      </label>
                      <label className="block">
                        <span className="tx-label">{t(locale, "auth.country")} *</span>
                        <select className="tx-select" value={form.country} onChange={(e) => updateField("country", e.target.value)} disabled={loading}>
                          {countries.map((c) => <option key={c}>{c}</option>)}
                        </select>
                      </label>
                    </motion.div>
                  )}
                  {step === 2 && (
                    <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                      <PasswordField label={t(locale, "auth.password")} required value={form.password} onChange={(v) => updateField("password", v)} confirmValue={form.confirmPassword} error={submitted ? errors.password : null} disabled={loading} />
                      <PasswordField label={t(locale, "auth.confirmPassword")} required value={form.confirmPassword} onChange={(v) => updateField("confirmPassword", v)} confirmValue={form.password} showStrength={false} showRequirements={false} error={submitted ? errors.confirmPassword : null} disabled={loading} placeholder={t(locale, "auth.confirmPassword")} />
                      <label className="flex cursor-pointer items-start gap-3 text-sm text-muted">
                        <input type="checkbox" required checked={form.terms} onChange={(e) => updateField("terms", e.target.checked)} className="mt-1 h-4 w-4 accent-[#354a40]" disabled={loading} />
                        <span>
                          {t(locale, "auth.termsPrefix")}{" "}
                          <Link href="/legal/cgv" className="text-sand-deep underline underline-offset-2 hover:text-ink">
                            {cgv?.label[locale] ?? cgv?.label.fr ?? "CGV"}
                          </Link>{" "}
                          {t(locale, "auth.termsAnd")}{" "}
                          <Link href="/legal/confidentialite" className="text-sand-deep underline underline-offset-2 hover:text-ink">
                            {privacy?.label[locale] ?? privacy?.label.fr ?? ""}
                          </Link>
                        </span>
                      </label>
                      {submitted && errors.terms && <p className="text-xs text-red-700">{errors.terms}</p>}
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="mt-8 flex gap-3">
                  {step > 0 && (
                    <button type="button" onClick={() => setStep((s) => s - 1)} className="tx-btn tx-btn-outline flex-1">
                      <ArrowLeft className="h-4 w-4" /> {t(locale, "common.back")}
                    </button>
                  )}
                  {step < 2 ? (
                    <button type="button" onClick={nextStep} className="tx-btn tx-btn-primary flex-1">
                      {t(locale, "auth.continue")} <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button type="submit" disabled={loading} className="tx-btn tx-btn-primary flex-1">
                      {loading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" /> {t(locale, "auth.creating")}
                        </>
                      ) : (
                        <>
                          {t(locale, "auth.submitRegister")} <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  )}
                </div>
              </form>
            )}

            <p className="tx-small mt-6 text-center">
              {t(locale, "auth.haveAccount")}{" "}
              <Link href="/login" className="font-semibold text-sand-deep underline underline-offset-4 hover:text-ink">
                {t(locale, "auth.submitLogin")}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </AuthPageBackground>
  );
}
