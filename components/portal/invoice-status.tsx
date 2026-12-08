/**
 * Customer invoice frontend types & semantic status badges.
 * Shapes mirror `serializeInvoice` in lib/serializers/client.ts so future
 * backend integration stays straightforward. FRONTEND ONLY — no financial
 * actions, no fabricated records.
 */

export type ClientInvoiceItem = {
  description: string;
  qty: number;
  price: number;
};

export type ClientInvoice = {
  id: string; // invoice number
  _id: string;
  clientId: string;
  client: string;
  orderId?: string;
  order?: string;
  service?: string;
  date: string;
  dueDate?: string;
  amount: number;
  currency?: string;
  status: string;
  items?: ClientInvoiceItem[];
  hasFile?: boolean;
  fileName?: string;
  fileSize?: number;
  fileMime?: string;
  /** Optional — used when the backend provides it later. */
  amountPaid?: number;
};

export type InvoiceStatusKey =
  | "paid"
  | "unpaid"
  | "partial"
  | "overdue"
  | "cancelled"
  | "draft";

/** Semantic colors per the approved invoice status design. */
const STATUS_STYLES: Record<InvoiceStatusKey, { bg: string; text: string }> = {
  paid: { bg: "#E5F3E9", text: "#166534" },
  unpaid: { bg: "#FFF2DF", text: "#92400E" },
  partial: { bg: "#E8F0FA", text: "#1E40AF" },
  overdue: { bg: "#FCE8E8", text: "#991B1B" },
  cancelled: { bg: "#F1EFEA", text: "#66645F" },
  draft: { bg: "#F1EFEA", text: "#66645F" },
};

export function invoiceStatusKey(status: string): InvoiceStatusKey {
  const s = (status || "").toLowerCase();
  if (s.includes("cancel")) return "cancelled";
  if (s.includes("overdue") || s.includes("retard")) return "overdue";
  if (s.includes("partial")) return "partial";
  if (s.includes("unpaid") || s.includes("pending") || s.includes("unpaid")) return "unpaid";
  if (s.includes("paid") || s.includes("payée")) return "paid";
  if (s.includes("draft") || s.includes("brouillon")) return "draft";
  return "unpaid";
}

export function invoiceStatusLabel(status: string, locale: "fr" | "en"): string {
  const key = invoiceStatusKey(status);
  const fr: Record<InvoiceStatusKey, string> = {
    paid: "Payée",
    unpaid: "Non payée",
    partial: "Partiellement payée",
    overdue: "En retard",
    cancelled: "Annulée",
    draft: "Brouillon",
  };
  const en: Record<InvoiceStatusKey, string> = {
    paid: "Paid",
    unpaid: "Unpaid",
    partial: "Partially paid",
    overdue: "Overdue",
    cancelled: "Cancelled",
    draft: "Draft",
  };
  return (locale === "fr" ? fr : en)[key];
}

export function formatInvoiceAmount(amount: number | undefined, currency?: string): string {
  if (typeof amount !== "number" || Number.isNaN(amount)) return "—";
  try {
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency: currency || "EUR",
    }).format(amount);
  } catch {
    return `${amount.toFixed(2)} ${currency || "EUR"}`;
  }
}

/**
 * Paid / outstanding derived from the backend status only.
 * Returns `undefined` when the backend does not provide enough information
 * (e.g. partially paid) — never invents payment figures.
 */
export function invoicePaidAmount(invoice: ClientInvoice): number | undefined {
  if (typeof invoice.amountPaid === "number") return invoice.amountPaid;
  const key = invoiceStatusKey(invoice.status);
  if (key === "paid") return invoice.amount;
  if (key === "unpaid" || key === "overdue" || key === "draft" || key === "cancelled") return 0;
  return undefined;
}

export function invoiceOutstanding(invoice: ClientInvoice): number | undefined {
  const paid = invoicePaidAmount(invoice);
  if (paid === undefined) return undefined;
  return Math.max(invoice.amount - paid, 0);
}

export function InvoiceStatusBadge({ status, label }: { status: string; label?: string }) {
  const key = invoiceStatusKey(status);
  const colors = STATUS_STYLES[key];
  return (
    <span
      className="inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold leading-none"
      style={{ backgroundColor: colors.bg, color: colors.text }}
    >
      {label ?? status}
    </span>
  );
}