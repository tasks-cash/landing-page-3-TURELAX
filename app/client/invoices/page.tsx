"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Download, Eye, Receipt } from "lucide-react";
import { PageHeader } from "@/components/portal";
import ClientEmptyState from "@/components/portal/ClientEmptyState";
import {
  InvoiceStatusBadge,
  invoiceStatusLabel,
  invoiceStatusKey,
  formatInvoiceAmount,
  invoiceOutstanding,
  type ClientInvoice,
} from "@/components/portal/invoice-status";
import { clientApi } from "@/lib/client/api";
import { useClientResource } from "@/lib/hooks/useClientResource";
import useLocale from "@/components/turelax/useLocale";
import { t } from "@/lib/i18n/shared";

type FilterKey = "all" | "paid" | "unpaid" | "partial" | "overdue" | "cancelled";

const FILTERS: { key: FilterKey; labelKey: string }[] = [
  { key: "all", labelKey: "client.invoices.filterAll" },
  { key: "paid", labelKey: "client.invoices.filterPaid" },
  { key: "unpaid", labelKey: "client.invoices.filterUnpaid" },
  { key: "partial", labelKey: "client.invoices.filterPartial" },
  { key: "overdue", labelKey: "client.invoices.filterOverdue" },
  { key: "cancelled", labelKey: "client.invoices.filterCancelled" },
];

/**
 * Customer invoices — real invoices from the existing client invoice API.
 * No demo data, no payment actions: read-only presentation.
 */
export default function ClientInvoicesPage() {
  const locale = useLocale();
  const [filter, setFilter] = useState<FilterKey>("all");
  const { data, loading, error, refetch } = useClientResource(
    () => clientApi.getInvoices().then((r) => (r.invoices ?? []) as ClientInvoice[]),
    []
  );

  const invoices = useMemo(() => data ?? [], [data]);
  const filtered = useMemo(
    () => (filter === "all" ? invoices : invoices.filter((inv) => invoiceStatusKey(inv.status) === filter)),
    [invoices, filter]
  );

  return (
    <div className="space-y-6">
      <PageHeader title={t(locale, "client.invoices.title")} description={t(locale, "client.invoices.subtitle")} />

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            className={`lux-pill ${filter === f.key ? "lux-pill-active" : ""}`}
          >
            {t(locale, f.labelKey)}
          </button>
        ))}
      </div>

      {error && (
        <div className="rounded-xl border border-[#E2DED6] bg-white px-4 py-3 text-sm text-[#991B1B]">
          {t(locale, "common.error")}{" "}
          <button type="button" onClick={refetch} className="underline">
            {t(locale, "common.retry")}
          </button>
        </div>
      )}

      {loading && <div className="skeleton h-40 w-full" aria-hidden="true" />}

      {!loading && !error && filtered.length === 0 && (
        <ClientEmptyState
          icon={<Receipt className="h-6 w-6" />}
          title={filter === "all" ? t(locale, "client.invoices.empty") : t(locale, "client.overview.emptySection")}
          description={t(locale, "client.invoices.emptyText")}
          action={
            <Link href="/produits" className="tx-btn tx-btn-primary">
              {t(locale, "client.overview.browseCatalog")}
            </Link>
          }
          secondaryAction={
            <Link href="/client/support" className="tx-btn tx-btn-outline">
              {t(locale, "client.common.contactSupport")}
            </Link>
          }
        />
      )}

      {!loading && filtered.length > 0 && (
        <>
          {/* Desktop table */}
          <div className="hidden overflow-hidden rounded-2xl border border-[#E2DED6] bg-white lg:block">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-[#F8F7F4] text-[11px] uppercase tracking-wider text-[#77736D]">
                  <th className="px-5 py-3.5">{t(locale, "client.invoices.number")}</th>
                  <th className="px-5 py-3.5">{t(locale, "client.invoices.issueDate")}</th>
                  <th className="px-5 py-3.5">{t(locale, "client.invoices.dueDate")}</th>
                  <th className="px-5 py-3.5">{t(locale, "client.invoices.description")}</th>
                  <th className="px-5 py-3.5">{t(locale, "client.invoices.total")}</th>
                  <th className="px-5 py-3.5">{t(locale, "client.invoices.outstanding")}</th>
                  <th className="px-5 py-3.5">{t(locale, "client.common.status")}</th>
                  <th className="px-5 py-3.5 text-right">{t(locale, "client.common.view")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DED6]">
                {filtered.map((inv) => (
                  <tr key={inv._id || inv.id} className="transition-colors hover:bg-[#FAF9F6]">
                    <td className="px-5 py-4 font-semibold text-[#171717]">{inv.id}</td>
                    <td className="px-5 py-4 text-[#66645F]">{inv.date || "—"}</td>
                    <td className="px-5 py-4 text-[#66645F]">{inv.dueDate || "—"}</td>
                    <td className="max-w-[220px] truncate px-5 py-4 text-[#66645F]">
                      {inv.service || inv.items?.[0]?.description || "—"}
                    </td>
                    <td className="px-5 py-4 font-medium text-[#171717]">
                      {formatInvoiceAmount(inv.amount, inv.currency)}
                    </td>
                    <td className="px-5 py-4 text-[#66645F]">
                      {formatInvoiceAmount(invoiceOutstanding(inv), inv.currency)}
                    </td>
                    <td className="px-5 py-4">
                      <InvoiceStatusBadge status={inv.status} label={invoiceStatusLabel(inv.status, locale)} />
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/client/invoices/${inv._id || inv.id}`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8D2C8] px-3 py-1.5 text-xs font-semibold text-[#171717] transition hover:border-[#8B7355]"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          {t(locale, "client.common.view")}
                        </Link>
                        {inv.hasFile && (
                          <a
                            href={`/api/client/invoices/${inv._id || inv.id}/download`}
                            className="inline-flex items-center rounded-lg border border-[#D8D2C8] px-3 py-1.5 text-xs font-semibold text-[#171717] transition hover:border-[#8B7355]"
                            title={t(locale, "client.invoices.downloadPdf")}
                          >
                            <Download className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="space-y-3 lg:hidden">
            {filtered.map((inv) => (
              <div key={inv._id || inv.id} className="rounded-2xl border border-[#E2DED6] bg-white p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[#171717]">{inv.id}</p>
                    <p className="mt-1 text-xs text-[#66645F]">
                      {t(locale, "client.invoices.issueDate")}: {inv.date || "—"}
                    </p>
                  </div>
                  <InvoiceStatusBadge status={inv.status} label={invoiceStatusLabel(inv.status, locale)} />
                </div>
                <p className="mt-3 text-sm text-[#66645F]">{inv.service || inv.items?.[0]?.description || "—"}</p>
                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="text-[#77736D]">{t(locale, "client.invoices.total")}</span>
                  <span className="font-semibold text-[#171717]">{formatInvoiceAmount(inv.amount, inv.currency)}</span>
                </div>
                <div className="mt-4 flex gap-2">
                  <Link
                    href={`/client/invoices/${inv._id || inv.id}`}
                    className="tx-btn tx-btn-primary flex-1 !py-2.5 !text-[11px]"
                  >
                    {t(locale, "client.common.viewDetails")}
                  </Link>
                  {inv.hasFile && (
                    <a
                      href={`/api/client/invoices/${inv._id || inv.id}/download`}
                      className="tx-btn tx-btn-outline !py-2.5 !text-[11px]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      {t(locale, "client.common.download")}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}