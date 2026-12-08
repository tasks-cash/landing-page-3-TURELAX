import { Building2, CreditCard, FileText, Wallet } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const paymentMethodsSummary =
  "We support flexible business payments depending on the project: Payoneer Payment Request, Stripe card payment, bank transfer, or a custom payment method agreed before project start.";

export const paymentTrustNote =
  "Payment method depends on project type, client country, invoice status, and agreed contract terms.";

export type PaymentMethod = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  accent: string;
};

export type PaymentInstruction = {
  id: string;
  title: string;
  description: string;
  steps: string[];
};

export const paymentInstructions: PaymentInstruction[] = [
  {
    id: "payoneer",
    title: "Payoneer Payment Request",
    description:
      "We send a secure Payoneer Payment Request after your invoice is approved and contract terms are confirmed.",
    steps: [
      "Invoice approved in your client portal",
      "Payment request sent to your business email",
      "Complete payment via Payoneer secure link",
      "Confirmation posted to your dashboard within 1–3 business days",
    ],
  },
  {
    id: "stripe",
    title: "Stripe Card Payment",
    description:
      "Pay approved invoices by card through Stripe when enabled for your project agreement.",
    steps: [
      "Open a pending invoice in the client portal",
      "Select Pay Now when Stripe is available",
      "Complete checkout on Stripe's secure page",
      "Instant confirmation and receipt in your dashboard",
    ],
  },
  {
    id: "bank",
    title: "Bank Transfer",
    description:
      "Wire or ACH transfer for business clients. Full banking details are provided on approved invoices only.",
    steps: [
      "Download or view your approved invoice",
      "Use the bank details listed on the invoice",
      "Include invoice number as payment reference",
      "Allow 2–5 business days for processing",
    ],
  },
  {
    id: "custom",
    title: "Custom Payment Agreement",
    description:
      "Milestone schedules, retainers, or region-specific methods agreed in writing before project start.",
    steps: [
      "Discuss requirements with your account manager",
      "Terms documented in statement of work",
      "Payment schedule aligned to project milestones",
      "All instructions delivered through official channels",
    ],
  },
];

export const paymentMethods: PaymentMethod[] = [
  {
    id: "payoneer",
    title: "Payoneer Payment Request",
    description:
      "Business payments via Payoneer Payment Request. Payment details are shared securely after invoice approval and contract confirmation.",
    icon: Wallet,
    accent: "border-violet-500/25 bg-violet-500/10 text-violet-400",
  },
  {
    id: "stripe",
    title: "Stripe Card Payment",
    description:
      "Secure card payments processed through Stripe for approved invoices and milestone billing. Available when enabled for your project agreement.",
    icon: CreditCard,
    accent: "border-violet-500/25 bg-violet-500/10 text-violet-400",
  },
  {
    id: "bank",
    title: "Bank Transfer",
    description:
      "Direct bank transfer for business clients. Transfer details and reference instructions are provided on approved invoices.",
    icon: Building2,
    accent: "border-emerald-500/25 bg-emerald-500/10 text-emerald-400",
  },
  {
    id: "custom",
    title: "Custom Agreement",
    description:
      "Custom payment method by agreement depending on project requirements, client location, and contract terms.",
    icon: FileText,
    accent: "border-amber-500/25 bg-amber-500/10 text-amber-400",
  },
];
