"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ClipboardList, Quote } from "lucide-react";
import ClientEmptyState from "./ClientEmptyState";
import useLocale from "@/components/turelax/useLocale";
import { t, type Locale } from "@/lib/i18n/shared";

interface ClientRequest {
  id: string;
  type: string;
  status: string;
  productRef: string;
  productName: string;
  category: string;
  quantity: string;
  requirements: string;
  createdAt: string | null;
}

const TYPE_LABELS: Record<string, Record<Locale, string>> = {
  quote: { fr: "Devis", en: "Quote" },
  custom: { fr: "Sur mesure", en: "Custom" },
  wholesale: { fr: "Professionnel", en: "Wholesale" },
  product_inquiry: { fr: "Produit", en: "Product" },
};

const STATUS_LABELS: Record<string, Record<Locale, string>> = {
  NEW: { fr: "Nouvelle", en: "New" },
  IN_REVIEW: { fr: "En cours", en: "In review" },
  REPLIED: { fr: "Traitée", en: "Replied" },
  CLOSED: { fr: "Clôturée", en: "Closed" },
};

/** Customer requests / quotations list (real data for the logged-in account). */
export default function ClientRequestsList({
  filterType,
  variant = "requests",
}: {
  filterType?: string;
  variant?: "requests" | "quotes";
}) {
  const locale = useLocale();
  const [requests, setRequests] = useState<ClientRequest[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/client/requests")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        if (!cancelled) setRequests(Array.isArray(d.requests) ? d.requests : []);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (error) {
    return (
      <ClientEmptyState
        icon={<ClipboardList className="h-6 w-6" />}
        title={t(locale, "common.error")}
        description={t(locale, "client.empty.loadError")}
        action={
          <button type="button" onClick={() => window.location.reload()} className="tx-btn tx-btn-primary">
            {t(locale, "common.retry")}
          </button>
        }
      />
    );
  }

  if (requests === null) {
    return <div className="skeleton h-40 w-full" aria-hidden="true" />;
  }

  const list = filterType ? requests.filter((r) => r.type === filterType) : requests;

  if (list.length === 0) {
    const isQuotes = variant === "quotes";
    return (
      <ClientEmptyState
        icon={isQuotes ? <Quote className="h-6 w-6" /> : <ClipboardList className="h-6 w-6" />}
        title={t(locale, isQuotes ? "client.empty.quotesTitle" : "client.empty.requestsTitle")}
        description={t(locale, isQuotes ? "client.empty.quotesText" : "client.empty.requestsText")}
        action={
          <Link href="/produits" className="tx-btn tx-btn-primary">
            {t(locale, "client.empty.browseCatalog")}
          </Link>
        }
        secondaryAction={
          <Link href="/devis" className="tx-btn tx-btn-outline">
            {t(locale, "client.empty.requestQuote")}
          </Link>
        }
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E2DED6] bg-white">
      <table className="w-full text-left text-sm">
        <thead className="bg-[#F8F7F4] text-[11px] uppercase tracking-wider text-[#77736D]">
          <tr>
            <th className="px-4 py-3">{t(locale, "client.common.reference")}</th>
            <th className="px-4 py-3">Type</th>
            <th className="px-4 py-3">{locale === "fr" ? "Produit" : "Product"}</th>
            <th className="px-4 py-3">{locale === "fr" ? "Quantité" : "Quantity"}</th>
            <th className="px-4 py-3">{t(locale, "client.common.date")}</th>
            <th className="px-4 py-3">{t(locale, "client.common.status")}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E2DED6]">
          {list.map((r) => (
            <tr key={r.id}>
              <td className="px-4 py-3 font-medium text-[#171717]">{r.id}</td>
              <td className="px-4 py-3 text-[#363636]">{TYPE_LABELS[r.type]?.[locale] ?? r.type}</td>
              <td className="px-4 py-3 text-[#66645F]">
                {r.productName || r.productRef || r.category || "—"}
              </td>
              <td className="px-4 py-3 text-[#66645F]">{r.quantity || "—"}</td>
              <td className="px-4 py-3 text-[#66645F]">
                {r.createdAt ? new Date(r.createdAt).toLocaleDateString(locale === "fr" ? "fr-FR" : "en-GB") : "—"}
              </td>
              <td className="px-4 py-3">
                <span className="rounded-full border border-[#E2DED6] bg-[#F8F7F4] px-3 py-1 text-xs text-[#363636]">
                  {STATUS_LABELS[r.status]?.[locale] ?? r.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}