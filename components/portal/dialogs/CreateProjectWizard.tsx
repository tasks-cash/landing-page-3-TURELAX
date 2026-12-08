"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import PremiumDialog from "./PremiumDialog";
import Button from "../Button";
import { FormInput, FormSelect, FormTextarea } from "../FormControls";
import { useClient } from "../ClientProvider";
import useLocale from "@/components/turelax/useLocale";
import { t } from "@/lib/i18n/shared";
import { demoCategories } from "@/lib/data/catalog-demo";

type RequestType = "quote" | "custom" | "wholesale" | "product_inquiry";

type CreateProjectWizardProps = {
  open: boolean;
  onClose: () => void;
  onCreated?: (requestId: string) => void;
};

/**
 * "New Request" modal — replaces the legacy software-agency project wizard.
 * Submits through the existing public request API (POST /api/requests), the
 * same endpoint used by the website's quotation / custom product forms.
 * No simulated success: a confirmation only appears after the server saves.
 */
export default function CreateProjectWizard({ open, onClose, onCreated }: CreateProjectWizardProps) {
  const locale = useLocale();
  const { client } = useClient();
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);
  const [form, setForm] = useState({
    type: "quote" as RequestType,
    category: "",
    productRef: "",
    quantity: "",
    materials: "",
    dimensions: "",
    requirements: "",
    budget: "",
  });

  const set =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const typeOptions = [
    { value: "quote", label: t(locale, "client.request.typeQuote") },
    { value: "custom", label: t(locale, "client.request.typeCustom") },
    { value: "wholesale", label: t(locale, "client.request.typeWholesale") },
    { value: "product_inquiry", label: t(locale, "client.request.typeInquiry") },
  ];

  const categoryOptions = demoCategories.map((c) => ({
    value: c.slug,
    label: String(c.name?.[locale] ?? c.name?.fr ?? c.slug),
  }));

  function reset() {
    setDone(false);
    setFailed(null);
    setForm({
      type: "quote",
      category: "",
      productRef: "",
      quantity: "",
      materials: "",
      dimensions: "",
      requirements: "",
      budget: "",
    });
  }

  function handleClose() {
    if (sending) return;
    onClose();
    window.setTimeout(reset, 300);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!client?.email || !client?.name) {
      setFailed(t(locale, "client.request.unavailable"));
      return;
    }
    setSending(true);
    setFailed(null);
    try {
      const res = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: form.type,
          locale,
          source: "/client",
          name: client.name,
          email: client.email,
          phone: client.phone || "",
          company: client.company || "",
          category: form.category,
          productRef: form.productRef,
          quantity: form.quantity,
          materials: form.materials,
          dimensions: form.dimensions,
          requirements:
            form.requirements +
            (form.budget ? `\n\nBudget indicatif: ${form.budget}` : ""),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setDone(true);
        if (data.id) onCreated?.(String(data.id));
      } else {
        setFailed(t(locale, "client.request.unavailable"));
      }
    } catch {
      setFailed(t(locale, "client.request.unavailable"));
    } finally {
      setSending(false);
    }
  }

  return (
    <PremiumDialog
      open={open}
      onClose={handleClose}
      size="lg"
      title={t(locale, "client.request.new")}
      description={t(locale, "client.request.description")}
      footer={
        done ? (
          <Button variant="primary" size="sm" onClick={handleClose}>
            {t(locale, "common.close")}
          </Button>
        ) : (
          <>
            <Button variant="ghost" size="sm" onClick={handleClose} disabled={sending}>
              {t(locale, "client.common.cancel")}
            </Button>
            <Button
              variant="primary"
              size="sm"
              icon={<Send className="h-3.5 w-3.5" />}
              onClick={handleSubmit}
              loading={sending}
              loadingText={t(locale, "client.common.sending")}
            >
              {t(locale, "client.request.send")}
            </Button>
          </>
        )
      }
    >
      {done ? (
        <div className="py-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#E5F3E9] bg-[#E5F3E9]">
            <CheckCircle2 className="h-6 w-6 text-[#166534]" />
          </div>
          <h4 className="mt-4 text-lg font-semibold text-[#171717]">{t(locale, "client.request.sent")}</h4>
          <p className="mx-auto mt-2 max-w-sm text-sm text-[#66645F]">{t(locale, "client.request.sentText")}</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {failed && (
            <div className="rounded-xl border border-[#FCE8E8] bg-[#FCE8E8] px-4 py-3 text-sm text-[#991B1B]">
              {failed}
            </div>
          )}

          <FormSelect
            label={t(locale, "client.request.type")}
            required
            options={typeOptions}
            value={form.type}
            onChange={set("type")}
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <FormSelect
              label={t(locale, "client.request.category")}
              options={categoryOptions}
              value={form.category}
              onChange={set("category")}
            />
            <FormInput
              label={t(locale, "client.request.productRef")}
              value={form.productRef}
              onChange={set("productRef")}
              placeholder="TX-…"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <FormInput
              label={t(locale, "client.request.quantity")}
              value={form.quantity}
              onChange={set("quantity")}
              inputMode="numeric"
            />
            <FormInput
              label={t(locale, "client.request.budget")}
              hint={t(locale, "common.optional")}
              value={form.budget}
              onChange={set("budget")}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <FormInput
              label={t(locale, "client.request.materials")}
              value={form.materials}
              onChange={set("materials")}
            />
            <FormInput
              label={t(locale, "client.request.dimensions")}
              value={form.dimensions}
              onChange={set("dimensions")}
            />
          </div>

          <FormTextarea
            label={t(locale, "client.request.requirements")}
            rows={4}
            value={form.requirements}
            onChange={set("requirements")}
            maxLength={2000}
          />
        </form>
      )}
    </PremiumDialog>
  );
}