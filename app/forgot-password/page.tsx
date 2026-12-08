"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Loader2, Mail } from "lucide-react";
import CompanyLogo from "@/components/shared/CompanyLogo";
import AuthPageBackground from "@/components/auth/AuthPageBackground";
import { useToast } from "@/components/ui/Toast";
import { validateEmail } from "@/lib/validation/form";
import { t } from "@/lib/i18n/shared";
import useLocale from "@/components/turelax/useLocale";

export default function ForgotPasswordPage() {
  const toast = useToast();
  const locale = useLocale();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    const err = validateEmail(email);
    setFieldError(err);
    if (err) {
      toast.error(t(locale, "auth.titleForgot"), err);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(t(locale, "auth.registerFailed"), data.error);
        setLoading(false);
        return;
      }
      setSubmitted(true);
      toast.info(t(locale, "auth.checkEmail"), t(locale, "auth.resetSent"));
    } catch {
      toast.error(t(locale, "auth.registerFailed"), t(locale, "forms.error"));
      setLoading(false);
    }
  }

  return (
    <AuthPageBackground>
      <div className="flex min-h-screen items-center justify-center px-4 py-16">
        <div className="w-full max-w-md">
          <Link
            href="/login"
            className="tx-link mb-8 !text-[11px]"
          >
            <ArrowLeft className="h-4 w-4" /> {t(locale, "auth.backToLogin")}
          </Link>

          <div className="tx-card rounded-[10px] p-8 shadow-[0_24px_70px_rgba(23,23,23,0.08)] sm:p-10">
            <CompanyLogo variant="auth" className="mb-6" />

            {submitted ? (
              <div className="py-4 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-forest" />
                <h2 className="mt-4 font-display text-2xl text-ink">{t(locale, "auth.checkEmail")}</h2>
                <p className="tx-small mt-2">{t(locale, "auth.resetSent")}</p>
                <Link href="/login" className="tx-btn tx-btn-primary mt-6">
                  {t(locale, "auth.submitLogin")}
                </Link>
              </div>
            ) : (
              <>
                <h2 className="font-display text-3xl text-ink">{t(locale, "auth.titleForgot")}</h2>
                <p className="tx-small mt-2">{t(locale, "auth.textForgot")}</p>
                <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                  <div>
                    <label htmlFor="forgot-email" className="tx-label">
                      {t(locale, "forms.email")}
                    </label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute top-1/2 left-4 h-[18px] w-[18px] -translate-y-1/2 text-muted" />
                      <input
                        id="forgot-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (touched) setFieldError(validateEmail(e.target.value));
                        }}
                        onBlur={() => setTouched(true)}
                        placeholder="vous@entreprise.com"
                        className="tx-input h-12 rounded-lg !py-0 pl-11"
                      />
                    </div>
                    {touched && fieldError && <p className="mt-1 text-xs text-red-700">{fieldError}</p>}
                  </div>
                  <button type="submit" disabled={loading} className="tx-btn tx-btn-primary h-12 w-full">
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : t(locale, "auth.submitForgot")}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </AuthPageBackground>
  );
}