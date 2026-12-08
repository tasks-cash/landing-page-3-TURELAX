"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Download, FileText, Headphones } from "lucide-react";
import {
  InvoiceStatusBadge,
  invoiceStatusLabel,
  formatInvoiceAmount,
  invoicePaidAmount,
  invoiceOutstanding,
  type ClientInvoice,
} from "@/components/portal/invoice-status";
import { clientApi } from "@/lib/client/api";
import { company } from "@/lib/data/company";
import useLocale from "@/components/turelax/useLocale";
import { t } from "@/lib/i18n/shared";

/**
 * Invoice details — professional document-style layout.
 * Read-only: no payment actions, no document generation.
 */
export default function ClientInvoiceDetailPage() {
  const locale = useLocale();
  const params = useParams<{ id: string }>();
  const id = params?.id ?? "";
  const [invoice, setInvoice] = useState<ClientInvoice | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    setLoading(true);
    clientApi
      .getInvoice(id)
      .then((r) => {
        if (!cancelled) setInvoice((r.invoice as ClientInvoice) ?? null);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  return (
    <div className="space-y-6">
      <Link href="/client/invoices" className="lux-back">
        <ArrowLeft className="h-3.5 w-3.5" />
        {t(locale, "client.common.backToInvoices")}
      </Link>

      {loading && <div className="skeleton h-[60vh] w-full" aria-hidden="true" />}

      {error && (
        <div className="rounded-2xl border border-[#E2DED6] bg-white p-10 text-center">
          <h3 className="font-display text-2xl text-[#171717]">{t(locale, "common.error")}</h3>
          <Link href="/client/invoices" className="tx-btn tx-btn-primary mt-6">
            {t(locale, "client.common.backToInvoices")}
          </Link>
        </div>
      )}

      {!loading && !error && !invoice && (
        <div className="rounded-2xl border border-[#E2DED6] bg-white p-10 text-center">
          <h3 className="font-display text-2xl text-[#171717]">{t(locale, "client.invoices.empty")}</h3>
          <Link href="/client/invoices" className="tx-btn tx-btn-primary mt-6">
            {t(locale, "client.common.backToInvoices")}
          </Link>
        </div>
      )}

      {!loading && !error && invoice && (
        <div className="overflow-hidden rounded-2xl border border-[#E2DED6] bg-white">
          {/* Document header */}
          <div className="flex flex-col gap-4 border-b border-[#E2DED6] px-6 py-6 sm:flex-row sm:items-start sm:justify-between sm:px-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8B7355]">{company.name}</p>
              <h1 className="mt-2 font-display text-3xl text-[#171717]">
                {t(locale, "client.invoices.number")} {invoice.id}
              </h1>
              <div className="mt-3">
                <InvoiceStatusBadge status={invoice.status} label={invoiceStatusLabel(invoice.status, locale)} />
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {invoice.hasFile ? (
                <a href={`/api/client/invoices/${invoice._id || invoice.id}/download`} className="tx-btn tx-btn-primary">
                  <Download className="h-4 w-4" />
                  {t(locale, "client.invoices.downloadPdf")}
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-sm border border-[#E2DED6] px-4 py-2.5 text-xs text-[#77736D]">
                  <FileText className="h-4 w-4" />
                  {t(locale, "client.invoices.noDocument")}
                </span>
              )}
              <Link href="/client/support" className="tx-btn tx-btn-outline">
                <Headphones className="h-4 w-4" />
                {t(locale, "client.common.contactSupport")}
              </Link>
            </div>
          </div>

          {/* Parties & dates */}
          <div className="grid gap-6 border-b border-[#E2DED6] px-6 py-6 sm:grid-cols-3 sm:px-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#77736D]">
                {t(locale, "client.invoices.issuedBy")}
              </p>
              <p className="mt-2 text-sm font-semibold text-[#171717]">{company.name}</p>
              <p className="mt-1 text-sm text-[#66645F]">{company.email}</p>
              <p className="text-sm text-[#66645F]">{company.phone}</p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#77736D]">
                {t(locale, "client.invoices.billTo")}
              </p>
              <p className="mt-2 text-sm font-semibold text-[#171717]">{invoice.client || "—"}</p>
            </div>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-[#77736D]">{t(locale, "client.invoices.issueDate")}</dt>
                <dd className="font-medium text-[#171717]">{invoice.date || "—"}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#77736D]">{t(locale, "client.invoices.dueDate")}</dt>
                <dd className="font-medium text-[#171717]">{invoice.dueDate || "—"}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#77736D]">{t(locale, "client.invoices.relatedOrder")}</dt>
                <dd className="font-medium text-[#171717]">{invoice.order || "—"}</dd>
              </div>
            </dl>
          </div>

          {/* Description / line items */}
          <div className="border-b border-[#E2DED6] px-6 py-6 sm:px-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#77736D]">
              {t(locale, "client.invoices.description")}
            </p>
            {invoice.items && invoice.items.length > 0 ? (
              <table className="mt-4 w-full text-left text-sm">
                <thead>
                  <tr className="text-[11px] uppercase tracking-wider text-[#77736D]">
                    <th className="pb-2 font-semibold">{t(locale, "client.invoices.description")}</th>
                    <th className="pb-2 text-right font-semibold">Qté</th>
                    <th className="pb-2 text-right font-semibold">{t(locale, "client.common.amount")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2DED6]">
                  {invoice.items.map((item, i) => (
                    <tr key={i}>
                      <td className="py-3 text-[#363636]">{item.description}</td>
                      <td className="py-3 text-right text-[#66645F]">{item.qty}</td>
                      <td className="py-3 text-right font-medium text-[#171717]">
                        {formatInvoiceAmount(item.qty * item.price, invoice.currency)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="mt-3 text-sm text-[#66645F]">{invoice.service || "—"}</p>
            )}
          </div>

          {/* Totals */}
          <div className="flex justify-end border-b border-[#E2DED6] px-6 py-6 sm:px-10">
            <dl className="w-full max-w-xs space-y-2 text-sm">
              <div className="flex justify-between gap-6">
                <dt className="text-[#77736D]">{t(locale, "client.invoices.total")}</dt>
                <dd className="font-semibold text-[#171717]">{formatInvoiceAmount(invoice.amount, invoice.currency)}</dd>
              </div>
              <div className="flex justify-between gap-6">
                <dt className="text-[#77736D]">{t(locale, "client.invoices.paid")}</dt>
                <dd className="font-medium text-[#171717]">
                  {invoicePaidAmount(invoice) === undefined ? "—" : formatInvoiceAmount(invoicePaidAmount(invoice), invoice.currency)}
                </dd>
              </div>
              <div className="flex justify-between gap-6 border-t border-[#E2DED6] pt-2">
                <dt className="font-semibold text-[#171717]">{t(locale, "client.invoices.outstanding")}</dt>
                <dd className="font-semibold text-[#171717]">
                  {invoiceOutstanding(invoice) === undefined ? "—" : formatInvoiceAmount(invoiceOutstanding(invoice), invoice.currency)}
                </dd>
              </div>
            </dl>
          </div>

          {/* Document preview */}
          <div className="px-6 py-6 sm:px-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#77736D]">
              {t(locale, "client.invoices.document")}
            </p>
            <div className="mt-3 flex flex-col items-center justify-center rounded-xl border border-dashed border-[#D8D2C8] bg-[#FAF9F6] px-6 py-10 text-center">
              <FileText className="h-8 w-8 text-[#8B7355]" />
              {invoice.hasFile ? (
                <>
                  <p className="mt-3 text-sm font-medium text-[#171717]">{invoice.fileName || invoice.id}</p>
                  <a
                    href={`/api/client/invoices/${invoice._id || invoice.id}/download`}
                    className="tx-btn tx-btn-outline mt-4"
                  >
                    <Download className="h-4 w-4" />
                    {t(locale, "client.invoices.downloadPdf")}
                  </a>
                </>
              ) : (
                <p className="mt-3 text-sm text-[#66645F]">{t(locale, "client.invoices.noDocument")}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}