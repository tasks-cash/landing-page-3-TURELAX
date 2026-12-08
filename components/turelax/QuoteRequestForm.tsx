"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { t, type Locale } from "@/lib/i18n/shared";

export type RequestType = "quote" | "custom" | "wholesale" | "product_inquiry";

interface FormState {
  name: string;
  email: string;
  phone: string;
  company: string;
  category: string;
  productRef: string;
  quantity: string;
  dimensions: string;
  materials: string;
  colorFinish: string;
  destination: string;
  requirements: string;
}

const EMPTY: FormState = {
  name: "",
  email: "",
  phone: "",
  company: "",
  category: "",
  productRef: "",
  quantity: "",
  dimensions: "",
  materials: "",
  colorFinish: "",
  destination: "",
  requirements: "",
};

/**
 * TURELAX request form — quotation, custom product, wholesale or product
 * inquiry. Persists to MongoDB via POST /api/requests and only shows success
 * after the server has actually saved the request.
 */
export default function QuoteRequestForm({
  locale = "fr",
  type = "quote",
  categories = [],
  prefill = {},
}: {
  locale?: Locale;
  type?: RequestType;
  categories?: { slug: string; label: string }[];
  prefill?: Partial<FormState>;
  compact?: boolean;
}) {
  const [form, setForm] = useState<FormState>({ ...EMPTY, ...prefill });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const set =
    (key: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          locale,
          source: typeof window !== "undefined" ? window.location.pathname : "",
          ...form,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setStatus("success");
        setForm({ ...EMPTY, ...prefill });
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
          <label className="tx-label" htmlFor={`qr-name-${type}`}>
            {t(locale, "forms.name")} *
          </label>
          <input id={`qr-name-${type}`} required className="tx-input" value={form.name} onChange={set("name")} />
        </div>
        <div>
          <label className="tx-label" htmlFor={`qr-email-${type}`}>
            {t(locale, "forms.email")} *
          </label>
          <input
            id={`qr-email-${type}`}
            type="email"
            required
            className="tx-input"
            value={form.email}
            onChange={set("email")}
          />
        </div>
        <div>
          <label className="tx-label" htmlFor={`qr-phone-${type}`}>
            {t(locale, "forms.phone")} — {t(locale, "common.optional")}
          </label>
          <input id={`qr-phone-${type}`} type="tel" className="tx-input" value={form.phone} onChange={set("phone")} />
        </div>
        <div>
          <label className="tx-label" htmlFor={`qr-company-${type}`}>
            {t(locale, "forms.company")} — {t(locale, "common.optional")}
          </label>
          <input id={`qr-company-${type}`} className="tx-input" value={form.company} onChange={set("company")} />
        </div>
        {categories.length > 0 && (
          <div>
            <label className="tx-label" htmlFor={`qr-category-${type}`}>
              {t(locale, "forms.category")}
            </label>
            <select id={`qr-category-${type}`} className="tx-select" value={form.category} onChange={set("category")}>
              <option value="">{t(locale, "forms.selectOption")}</option>
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label className="tx-label" htmlFor={`qr-ref-${type}`}>
            {t(locale, "forms.productRef")} — {t(locale, "common.optional")}
          </label>
          <input id={`qr-ref-${type}`} className="tx-input" value={form.productRef} onChange={set("productRef")} />
        </div>

        <div>
          <label className="tx-label" htmlFor={`qr-qty-${type}`}>
            {t(locale, "forms.quantity")}
          </label>
          <input id={`qr-qty-${type}`} className="tx-input" value={form.quantity} onChange={set("quantity")} />
        </div>

        <div>
          <label className="tx-label" htmlFor={`qr-dim-${type}`}>
            {t(locale, "forms.dimensions")}
          </label>
          <input id={`qr-dim-${type}`} className="tx-input" value={form.dimensions} onChange={set("dimensions")} />
        </div>

        <div>
          <label className="tx-label" htmlFor={`qr-mat-${type}`}>
            {t(locale, "forms.materials")}
          </label>
          <input id={`qr-mat-${type}`} className="tx-input" value={form.materials} onChange={set("materials")} />
        </div>

        <div>
          <label className="tx-label" htmlFor={`qr-color-${type}`}>
            {t(locale, "forms.colorFinish")}
          </label>
          <input id={`qr-color-${type}`} className="tx-input" value={form.colorFinish} onChange={set("colorFinish")} />
        </div>

        {type === "wholesale" && (
          <div>
            <label className="tx-label" htmlFor={`qr-dest-${type}`}>
              {t(locale, "forms.destination")}
            </label>
            <input id={`qr-dest-${type}`} className="tx-input" value={form.destination} onChange={set("destination")} />
          </div>
        )}
      </div>

      <div className="mt-5">
        <label className="tx-label" htmlFor={`qr-req-${type}`}>
          {t(locale, "forms.requirements")}
        </label>
        <textarea id={`qr-req-${type}`} className="tx-textarea" value={form.requirements} onChange={set("requirements")} />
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