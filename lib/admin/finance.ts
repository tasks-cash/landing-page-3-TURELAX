/**
 * Financial math for admin order & payment management.
 *
 * All balances are derived from persisted payment records — never from
 * frontend state. "Net received" = completed payments − completed refunds.
 * Orders are only marked fully paid when net received covers the full
 * amount. Multi-currency safety: totals must be aggregated per currency
 * (see groupTotalsByCurrency) — never sum different currencies directly.
 */

import { Payment } from "@/lib/models/Payment";
import { monthKey } from "./datetime";

export type PaymentLike = {
  amount: number;
  status?: string | null;
  kind?: string | null;
};

export type OrderFinancials = {
  total: number;
  totalPayments: number;
  totalRefunds: number;
  netReceived: number;
  remaining: number;
  paymentStatus: "unpaid" | "partial" | "paid" | "refunded";
};

/** Derive order financials from its persisted payment records. */
export function computeOrderFinancials(
  orderAmount: number,
  payments: PaymentLike[]
): OrderFinancials {
  const total = Number.isFinite(orderAmount) && orderAmount > 0 ? orderAmount : 0;
  let totalPayments = 0;
  let totalRefunds = 0;
  for (const p of payments) {
    if (p.status !== "completed") continue;
    const amt = Number(p.amount) || 0;
    if (p.kind === "refund") totalRefunds += amt;
    else totalPayments += amt;
  }
  const netReceived = totalPayments - totalRefunds;
  const remaining = Math.max(0, Math.round((total - netReceived) * 100) / 100);

  let paymentStatus: OrderFinancials["paymentStatus"];
  if (totalPayments > 0 && totalRefunds >= totalPayments) paymentStatus = "refunded";
  else if (total <= 0) paymentStatus = netReceived > 0 ? "paid" : "unpaid";
  else if (netReceived >= total) paymentStatus = "paid";
  else if (netReceived > 0) paymentStatus = "partial";
  else paymentStatus = "unpaid";

  return { total, totalPayments, totalRefunds, netReceived, remaining, paymentStatus };
}

/**
 * Recompute and persist an order's paymentStatus from its payment records.
 * Returns the derived financials. Safe to call after any payment or price
 * change (historical payment amounts are never rewritten).
 */
export async function syncOrderPaymentStatus(order: {
  _id: unknown;
  amount?: number;
  currency?: string;
  paymentStatus?: string;
  save(): Promise<unknown>;
}): Promise<OrderFinancials> {
  const rows = await Payment.find({ orderId: order._id })
    .select("amount status kind")
    .lean<PaymentLike[]>();
  const fin = computeOrderFinancials(order.amount ?? 0, rows);
  const next = fin.paymentStatus;
  if (order.paymentStatus !== next) {
    order.paymentStatus = next;
    await order.save();
  }
  return fin;
}

/** Load payments grouped by order id (N+1-safe). Combine with computeOrderFinancials. */
export async function loadPaymentsByOrder(
  orderIds: unknown[]
): Promise<Map<string, PaymentLike[]>> {
  const rows = await Payment.find({ orderId: { $in: orderIds } })
    .select("orderId amount status kind")
    .lean<Array<PaymentLike & { orderId?: unknown }>>();
  const byOrder = new Map<string, PaymentLike[]>();
  for (const r of rows) {
    const key = String(r.orderId ?? "");
    if (!byOrder.has(key)) byOrder.set(key, []);
    byOrder.get(key)!.push(r);
  }
  return byOrder;
}

/**
 * Human-friendly, sortable order number, e.g. ORD-261028-4F2A.
 * Uses date + crypto-ish randomness; uniqueness is enforced by the sparse
 * unique index with a single retry.
 */
export function generateOrderNumber(now: Date = new Date()): string {
  const y = String(now.getUTCFullYear()).slice(2);
  const m = String(now.getUTCMonth() + 1).padStart(2, "0");
  const d = String(now.getUTCDate()).padStart(2, "0");
  const rand = Math.floor(Math.random() * 0xffff)
    .toString(16)
    .toUpperCase()
    .padStart(4, "0");
  return `ORD-${y}${m}${d}-${rand}`;
}

/** Per-currency totals — currencies are never added together. */
export type CurrencyTotals = Record<
  string,
  {
    orderValue: number;
    paymentsReceived: number;
    refunds: number;
    outstanding: number;
    count: number;
  }
>;

export function emptyCurrencyTotals(): CurrencyTotals {
  return {};
}

export function addToCurrencyTotals(
  totals: CurrencyTotals,
  currency: string,
  parts: { orderValue?: number; paymentsReceived?: number; refunds?: number; outstanding?: number; count?: number }
): CurrencyTotals {
  const key = (currency || "USD").toUpperCase();
  if (!totals[key]) {
    totals[key] = { orderValue: 0, paymentsReceived: 0, refunds: 0, outstanding: 0, count: 0 };
  }
  const t = totals[key];
  t.orderValue += parts.orderValue ?? 0;
  t.paymentsReceived += parts.paymentsReceived ?? 0;
  t.refunds += parts.refunds ?? 0;
  t.outstanding += parts.outstanding ?? 0;
  t.count += parts.count ?? 0;
  return totals;
}

/** Net completed payment totals per month key ("YYYY-MM") for one currency. */
export function monthlyNetReceived(
  rows: Array<{ amount: number; status?: string | null; kind?: string | null; date?: Date | string | null; createdAt?: Date | string }>,
  monthKeys: string[]
): number[] {
  const buckets = new Map<string, number>(monthKeys.map((k) => [k, 0]));
  for (const r of rows) {
    if (r.status !== "completed") continue;
    const raw = r.date ?? r.createdAt;
    if (!raw) continue;
    const d = typeof raw === "string" ? new Date(raw) : raw;
    if (Number.isNaN(d.getTime())) continue;
    const key = monthKey(d);
    if (!buckets.has(key)) continue;
    const signed = r.kind === "refund" ? -(Number(r.amount) || 0) : Number(r.amount) || 0;
    buckets.set(key, buckets.get(key)! + signed);
  }
  return monthKeys.map((k) => Math.round((buckets.get(k) ?? 0) * 100) / 100);
}

export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

/** Payment status display labels (shared by serializers + UI). */
export const PAYMENT_STATUS_LABELS: Record<string, string> = {
  unpaid: "Unpaid",
  partial: "Partially Paid",
  paid: "Paid",
  refunded: "Refunded",
};