/**
 * Shared admin constants — client-safe (no server imports).
 * Single source of truth for design service categories, order statuses,
 * priorities, and payment methods (used by both UI forms and API routes).
 */

/** SANA Digital is a DESIGN-ONLY agency — these are the only service categories. */
export const DESIGN_SERVICE_CATEGORIES = [
  "Logo Design",
  "Brand Identity",
  "Graphic Design",
  "Social Media Design",
  "Advertising Design",
  "Packaging Design",
  "Print Design",
  "UI/UX Design",
  "Presentation Design",
  "Digital Illustration",
  "Photo Editing",
  "Other Design Services",
] as const;

export const ORDER_STATUSES = [
  "pending",
  "accepted",
  "in_progress",
  "review",
  "revision_requested",
  "delivered",
  "completed",
  "cancelled",
] as const;

export const ORDER_STATUS_LABELS: Record<string, string> = {
  pending: "Pending",
  accepted: "Accepted",
  in_progress: "In Progress",
  review: "Under Review",
  revision_requested: "Revision Requested",
  delivered: "Delivered",
  completed: "Completed",
  cancelled: "Cancelled",
};

export const ORDER_STATUS_OPTIONS = ORDER_STATUSES.map((s) => ({
  value: s,
  label: ORDER_STATUS_LABELS[s],
}));

export const ORDER_PRIORITIES = ["low", "normal", "high", "urgent"] as const;

export const ORDER_PRIORITY_OPTIONS = [
  { value: "low", label: "Low" },
  { value: "normal", label: "Normal" },
  { value: "high", label: "High" },
  { value: "urgent", label: "Urgent" },
];

export const PAYMENT_METHODS = [
  "bank_transfer",
  "cash",
  "paypal",
  "card",
  "payoneer",
  "stripe",
  "custom",
  "other",
] as const;

export const PAYMENT_METHOD_LABELS: Record<string, string> = {
  bank_transfer: "Bank Transfer",
  cash: "Cash",
  paypal: "PayPal",
  card: "Card",
  payoneer: "Payoneer Payment Request",
  stripe: "Stripe Card Payment",
  custom: "Custom Payment Agreement",
  other: "Other",
};

export const PAYMENT_METHOD_OPTIONS = PAYMENT_METHODS.map((m) => ({
  value: m,
  label: PAYMENT_METHOD_LABELS[m] || m,
}));

export const CURRENCY_OPTIONS = [
  { value: "USD", label: "USD — US Dollar" },
  { value: "EUR", label: "EUR — Euro" },
  { value: "GBP", label: "GBP — British Pound" },
  { value: "CAD", label: "CAD — Canadian Dollar" },
  { value: "AUD", label: "AUD — Australian Dollar" },
];

export function formatMoney(amount: number, currency = "USD"): string {
  try {
    return new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 2 }).format(amount);
  } catch {
    return `${currency} ${amount.toFixed(2)}`;
  }
}

export function statusLabel(status?: string): string {
  if (!status) return "—";
  return ORDER_STATUS_LABELS[status] || status.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}