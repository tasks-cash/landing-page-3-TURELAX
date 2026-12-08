"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";
import CompanyLogo from "@/components/shared/CompanyLogo";
import { footerNav } from "@/lib/config/navigation";
import { t } from "@/lib/i18n/shared";
import useLocale from "@/components/turelax/useLocale";

export default function PremiumLoginCard() {
  const router = useRouter();
  const locale = useLocale();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [focusedField, setFocusedField] = useState<"email" | "password" | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, rememberMe }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || t(locale, "auth.loginFailed"));
        setLoading(false);
        return;
      }

      setSuccess(true);
      setLoading(false);

      const destination =
        data.user?.role === "client" || !data.user?.role
          ? "/client/dashboard"
          : data.redirectTo || "/client/dashboard";

      setTimeout(() => {
        router.push(destination);
        router.refresh();
      }, 900);
    } catch {
      setError(t(locale, "auth.serverUnreachable"));
      setLoading(false);
    }
  };

  const inputClass = (field: "email" | "password") =>
    `tx-input h-12 rounded-lg !py-0 pl-11 ${
      focusedField === field ? "!border-forest !shadow-[0_0_0_3px_rgba(53,74,64,0.12)]" : ""
    }`;

  return (
    <div className="mx-auto w-full max-w-[480px] px-4 py-10 sm:px-6 lg:max-w-[520px] lg:py-16">
      <div className="tx-card rounded-[10px] p-8 shadow-[0_24px_70px_rgba(23,23,23,0.08)] sm:p-10">
        <div className="mb-8 flex flex-col items-center text-center">
          <CompanyLogo variant="auth" showText={false} className="mb-5" />
          <h2 className="font-display text-3xl text-ink">{t(locale, "auth.titleLogin")}</h2>
          <p className="tx-small mt-2 max-w-sm">{t(locale, "auth.textLogin")}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </p>
          )}
          {success && (
            <p
              role="status"
              className="flex items-center gap-2 rounded-lg border border-forest/25 bg-forest/[0.06] px-4 py-3 text-sm text-forest"
            >
              <CheckCircle2 className="h-5 w-5 shrink-0" />
              {t(locale, "auth.welcomePortal")}
            </p>
          )}

          <div>
            <label htmlFor="email" className="tx-label">
              {t(locale, "forms.email")}
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-1/2 left-4 h-[18px] w-[18px] -translate-y-1/2 text-muted" />
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocusedField("email")}
                onBlur={() => setFocusedField(null)}
                placeholder="vous@entreprise.com"
                className={inputClass("email")}
                autoComplete="email"
                disabled={loading || success}
              />
            </div>
          </div>

          <div>
            <div className="mb-2.5 flex items-center justify-between">
              <label htmlFor="password" className="tx-label !mb-0">
                {t(locale, "auth.password")}
              </label>
              <Link
                href="/forgot-password"
                className="text-xs font-semibold text-sand-deep transition-colors hover:text-ink"
              >
                {t(locale, "auth.forgot")}
              </Link>
            </div>
            <div className="relative">
              <Lock className="pointer-events-none absolute top-1/2 left-4 h-[18px] w-[18px] -translate-y-1/2 text-muted" />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setFocusedField("password")}
                onBlur={() => setFocusedField(null)}
                placeholder={t(locale, "auth.password")}
                className={`${inputClass("password")} pr-11`}
                autoComplete="current-password"
                disabled={loading || success}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute top-1/2 right-3.5 -translate-y-1/2 text-muted transition-colors hover:text-ink"
                aria-label={t(locale, "auth.password")}
              >
                {showPassword ? <EyeOff className="h-[18px] w-[18px]" /> : <Eye className="h-[18px] w-[18px]" />}
              </button>
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 text-sm text-muted">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 accent-[#354a40]"
              disabled={loading || success}
            />
            {t(locale, "auth.remember")}
          </label>

          <button type="submit" disabled={loading || success} className="tx-btn tx-btn-primary h-12 w-full">
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                {t(locale, "forms.sending")}
              </>
            ) : success ? (
              <>
                <CheckCircle2 className="h-5 w-5" />
                {t(locale, "auth.welcomePortal")}
              </>
            ) : (
              <>
                {t(locale, "auth.submitLogin")}
                <ArrowRight className="h-5 w-5" />
              </>
            )}
          </button>
        </form>
        <div className="mt-7 flex flex-col gap-3">
          <Link href="/register" className="tx-btn tx-btn-outline h-12 w-full">
            {t(locale, "auth.submitRegister")}
          </Link>
          <Link href="/devis" className="tx-link mt-1 justify-center">
            {t(locale, "buttons.requestQuote")}
          </Link>
        </div>

        <p className="tx-small mt-6 text-center">
          {t(locale, "auth.noAccount")}{" "}
          <Link
            href="/register"
            className="font-semibold text-sand-deep underline underline-offset-4 hover:text-ink"
          >
            {t(locale, "auth.submitRegister")}
          </Link>
        </p>
      </div>

      <nav
        aria-label={t(locale, "nav.legal")}
        className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted"
      >
        {footerNav.legal.slice(0, 3).map((link) => (
          <Link key={link.href} href={link.href} className="transition-colors hover:text-ink">
            {link.label[locale] ?? link.label.fr}
          </Link>
        ))}
        <Link href="/contact" className="transition-colors hover:text-ink">
          {t(locale, "nav.contact")}
        </Link>
      </nav>
    </div>
  );
}