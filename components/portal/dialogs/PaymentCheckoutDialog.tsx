"use client";

import { useState } from "react";
import { CreditCard, Landmark, Wallet, Shield, Lock, CheckCircle2 } from "lucide-react";
import PremiumDialog from "./PremiumDialog";
import SuccessDialog from "./SuccessDialog";
import Button from "../Button";
import { FormInput } from "../FormControls";
import { clientApi, formatCurrency } from "@/lib/client/api";

const METHODS = [
  { id: "stripe", label: "Card Payment", desc: "Visa, Mastercard, Amex via Stripe", icon: CreditCard, accent: "border-violet-500/25 bg-violet-500/10 text-violet-400" },
  { id: "bank_transfer", label: "Bank Transfer", desc: "Wire or ACH to business account", icon: Landmark, accent: "border-violet-500/25 bg-violet-500/10 text-violet-400" },
  { id: "payoneer", label: "Payoneer", desc: "Payment request link", icon: Wallet, accent: "border-amber-500/25 bg-amber-500/10 text-amber-400" },
  { id: "custom", label: "Custom Agreement", desc: "Milestone or retainer billing", icon: Shield, accent: "border-emerald-500/25 bg-emerald-500/10 text-emerald-400" },
] as const;

type PaymentCheckoutDialogProps = {
  open: boolean;
  onClose: () => void;
  amount?: number;
  invoiceId?: string;
  invoiceLabel?: string;
};

export default function PaymentCheckoutDialog({
  open,
  onClose,
  amount = 0,
  invoiceId,
  invoiceLabel,
}: PaymentCheckoutDialogProps) {
  const [method, setMethod] = useState<(typeof METHODS)[number]["id"]>("stripe");
  const [txRef, setTxRef] = useState("");
  const [loading, setLoading] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);

  async function handleConfirm() {
    if (!txRef.trim() && method !== "stripe") return;
    setLoading(true);
    try {
      await clientApi.confirmPayment({
        method,
        amount,
        txRef: txRef || `STRIPE-${Date.now()}`,
        invoiceId,
        notes: invoiceLabel,
      });
      setSuccessOpen(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <PremiumDialog
        open={open && !successOpen}
        onClose={onClose}
        size="lg"
        title="Complete Payment"
        description={invoiceLabel ? `Paying ${invoiceLabel}` : "Choose your preferred payment method"}
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={onClose} disabled={loading}>Cancel</Button>
            <Button variant="primary" size="sm" onClick={handleConfirm} loading={loading} icon={<Lock className="h-3.5 w-3.5" />}>
              Confirm {formatCurrency(amount)}
            </Button>
          </>
        }
      >
        <div className="mb-6 flex items-center justify-between rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
          <div>
            <p className="text-xs text-zinc-600">Amount due</p>
            <p className="text-2xl font-semibold tracking-tight text-white">{formatCurrency(amount)}</p>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-emerald-400">
            <Shield className="h-3.5 w-3.5" />
            SSL Secured
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {METHODS.map((m) => {
            const Icon = m.icon;
            const active = method === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setMethod(m.id)}
                className={`lux-payment-method text-left ${active ? "lux-payment-method-active" : ""}`}
              >
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl border ${m.accent}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-zinc-200">{m.label}</p>
                  <p className="mt-0.5 text-xs text-zinc-600">{m.desc}</p>
                </div>
                {active && <CheckCircle2 className="ml-auto h-4 w-4 text-indigo-400" />}
              </button>
            );
          })}
        </div>

        {method !== "stripe" && (
          <div className="mt-5">
            <FormInput label="Transaction Reference" value={txRef} onChange={(e) => setTxRef(e.target.value)} placeholder="Wire ref, Payoneer ID, etc." />
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 border-t border-white/[0.06] pt-5 text-[10px] uppercase tracking-wider text-zinc-600">
          <span className="flex items-center gap-1"><Lock className="h-3 w-3" /> 256-bit encryption</span>
          <span className="flex items-center gap-1"><Shield className="h-3 w-3" /> PCI DSS</span>
          <span className="flex items-center gap-1"><CheckCircle2 className="h-3 w-3" /> Verified merchant</span>
        </div>
      </PremiumDialog>

      <SuccessDialog
        open={successOpen}
        onClose={() => {
          setSuccessOpen(false);
          onClose();
          setTxRef("");
        }}
        title="Payment Submitted"
        description="Your payment confirmation is pending review. You'll receive an update shortly."
        actionLabel="Done"
      />
    </>
  );
}
