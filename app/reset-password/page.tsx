"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Lock, ArrowLeft, CheckCircle2, Loader2 } from "lucide-react";
import CompanyLogo from "@/components/shared/CompanyLogo";
import AuthPageBackground from "@/components/auth/AuthPageBackground";
import { t } from "@/lib/i18n/shared";
import useLocale from "@/components/turelax/useLocale";

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const locale = useLocale();
  const token = searchParams.get("token") || "";
  const email = searchParams.get("email") || "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError(t(locale, "auth.pwMismatch"));
      return;
    }
    if (password.length < 8) {
      setError(t(locale, "auth.pwTooShort"));
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, token, password, confirmPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || t(locale, "auth.resetFailed"));
        setLoading(false);
        return;
      }
      setSuccess(true);
      setTimeout(() => router.push("/login"), 2000);
    } catch {
      setError(t(locale, "auth.resetFailed"));
      setLoading(false);
    }
  }

  if (!token || !email) {
    return (
      <p className="text-sm text-red-700">
        {t(locale, "auth.resetFailed")}{" "}
        <Link href="/forgot-password" className="text-sand-deep underline underline-offset-2 hover:text-ink">
          {t(locale, "auth.titleForgot")}
        </Link>
      </p>
    );
  }

  if (success) {
    return (
      <div className="py-4 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-forest" />
        <h2 className="mt-4 font-display text-2xl text-ink">{t(locale, "auth.titleReset")}</h2>
        <p className="tx-small mt-2">{t(locale, "auth.welcomePortal")}</p>
      </div>
    );
  }

  return (
    <>
      <h2 className="font-display text-3xl text-ink">{t(locale, "auth.titleReset")}</h2>
      <p className="tx-small mt-2">{t(locale, "auth.textReset")}</p>
      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        {error && (
          <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}
        <div>
          <label htmlFor="password" className="tx-label">
            {t(locale, "auth.password")}
          </label>
          <input
            id="password"
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="tx-input"
            disabled={loading}
          />
        </div>
        <div>
          <label htmlFor="confirmPassword" className="tx-label">
            {t(locale, "auth.confirmPassword")}
          </label>
          <input
            id="confirmPassword"
            type="password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="tx-input"
            disabled={loading}
          />
        </div>
        <button type="submit" disabled={loading} className="tx-btn tx-btn-primary h-12 w-full">
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
          {t(locale, "auth.submitReset")}
        </button>
      </form>
    </>
  );
}

export default function ResetPasswordPage() {
  const locale = useLocale();
  return (
    <AuthPageBackground>
      <div className="flex min-h-screen items-center justify-center px-4 py-16">
        <div className="w-full max-w-md">
          <Link href="/login" className="tx-link mb-8 !text-[11px]">
            <ArrowLeft className="h-4 w-4" /> {t(locale, "auth.backToLogin")}
          </Link>
          <div className="tx-card rounded-[10px] p-8 shadow-[0_24px_70px_rgba(23,23,23,0.08)] sm:p-10">
            <CompanyLogo variant="auth" className="mb-6" />
            <Suspense fallback={<p className="tx-small">{t(locale, "common.loading")}</p>}>
              <ResetPasswordForm />
            </Suspense>
          </div>
        </div>
      </div>
    </AuthPageBackground>
  );
}