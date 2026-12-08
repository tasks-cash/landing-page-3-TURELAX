"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { t, type Locale } from "@/lib/i18n/shared";

/** Contact form — persists to the existing Contact system via /api/contact. */
export default function ContactForm({ locale = "fr" }: { locale?: Locale }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const set =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setStatus("success");
        setForm({ name: "", email: "", phone: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="tx-card flex items-start gap-4 p-8">
        <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-forest" strokeWidth={1.6} />
        <div>
          <h3 className="font-display text-2xl text-ink">{t(locale, "buttons.sent")}</h3>
          <p className="tx-body mt-2">{t(locale, "forms.success")}</p>
          <button type="button" onClick={() => setStatus("idle")} className="tx-link mt-5">
            {t(locale, "common.retry")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="tx-card p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="tx-label" htmlFor="contact-name">
            {t(locale, "forms.name")} *
          </label>
          <input id="contact-name" required className="tx-input" value={form.name} onChange={set("name")} />
        </div>
        <div>
          <label className="tx-label" htmlFor="contact-email">
            {t(locale, "forms.email")} *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            className="tx-input"
            value={form.email}
            onChange={set("email")}
          />
        </div>
        <div>
          <label className="tx-label" htmlFor="contact-phone">
            {t(locale, "forms.phone")} — {t(locale, "common.optional")}
          </label>
          <input id="contact-phone" type="tel" className="tx-input" value={form.phone} onChange={set("phone")} />
        </div>
        <div>
          <label className="tx-label" htmlFor="contact-subject">
            {t(locale, "forms.subject")}
          </label>
          <input id="contact-subject" className="tx-input" value={form.subject} onChange={set("subject")} />
        </div>
      </div>

      <div className="mt-5">
        <label className="tx-label" htmlFor="contact-message">
          {t(locale, "forms.message")} *
        </label>
        <textarea id="contact-message" required className="tx-textarea" value={form.message} onChange={set("message")} />
      </div>

      {status === "error" && (
        <p className="mt-4 text-sm font-medium text-red-700">{t(locale, "forms.error")}</p>
      )}

      <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
        <button type="submit" disabled={status === "sending"} className="tx-btn tx-btn-primary">
          {status === "sending" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> {t(locale, "forms.sending")}
            </>
          ) : (
            t(locale, "forms.submit")
          )}
        </button>
        <p className="tx-small">{t(locale, "forms.requiredFields")}</p>
      </div>
    </form>
  );
}