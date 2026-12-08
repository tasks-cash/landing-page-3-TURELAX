"use client";

import { useEffect, useMemo, useState } from "react";
import { Loader2, Plus } from "lucide-react";
import Modal from "@/components/portal/Modal";
import Button from "@/components/portal/Button";
import { FormInput, FormSelect, FormTextarea } from "@/components/portal/FormControls";
import { useToast } from "@/components/ui/Toast";
import { DateTimeField } from "./fields";
import { PAYMENT_METHOD_OPTIONS, formatMoney } from "@/lib/admin/constants";
import { toDateInputValue, toTimeInputValue } from "@/lib/admin/datetime";

export type PaymentOrderOption = {
  id: string;
  orderNumber: string;
  title: string;
  client: string;
  amount: number;
  paidAmount: number;
  remainingAmount: number;
  currency: string;
};

export default function PaymentFormModal({
  open,
  onClose,
  onSaved,
  orders,
  presetOrderId,
}: {
  open: boolean;
  onClose: () => void;
  onSaved: () => void;
  orders: PaymentOrderOption[];
  presetOrderId?: string;
}) {
  const toast = useToast();
  const [orderId, setOrderId] = useState("");
  const [kind, setKind] = useState("payment");
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("bank_transfer");
  const [txRef, setTxRef] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (open) {
      const now = new Date();
      setOrderId(presetOrderId || "");
      setKind("payment");
      setAmount("");
      setMethod("bank_transfer");
      setTxRef("");
      setDate(toDateInputValue(now));
      setTime(toTimeInputValue(now));
      setNotes("");
      setSubmitting(false);
      setServerError(null);
      setErrors({});
    }
  }, [open, presetOrderId]);

  const order = useMemo(() => orders.find((o) => o.id === orderId), [orders, orderId]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    const errs: Record<string, string> = {};
    if (!orderId) errs.orderId = "Please select an order";
    const value = Number(amount);
    if (!amount || !Number.isFinite(value) || value <= 0) errs.amount = "Enter a valid amount greater than zero";
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      toast.error("Please fix the highlighted fields");
      return;
    }
    setSubmitting(true);
    setServerError(null);
    try {
      const res = await fetch("/api/admin/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          orderId,
          kind,
          amount: value,
          method,
          txRef,
          date: date ? `${date}T${time || "00:00"}` : "",
          notes,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setServerError(data.error || "Unable to record payment. Please try again.");
        toast.error("Save failed", data.error || "Please try again.");
        return;
      }
      toast.success(kind === "refund" ? "Refund recorded" : "Payment recorded", `${formatMoney(value, order?.currency)} saved successfully.`);
      onSaved();
    } catch {
      setServerError("Network error — please try again.");
      toast.error("Save failed", "Network error — please try again.");
    } finally {
      setSubmitting(false);
    }
  }
  return (
    <Modal
      open={open}
      onClose={submitting ? () => {} : onClose}
      title="Record Payment"
      description="Payments are linked to an order and balances recompute automatically from persisted records."
      size="md"
      footer={
        <div className="flex items-center justify-end gap-3">
          <Button variant="ghost" onClick={onClose} disabled={submitting}>Cancel</Button>
          <Button variant="primary" onClick={handleSubmit} disabled={submitting} icon={submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}>
            {submitting ? "Saving…" : kind === "refund" ? "Record Refund" : "Record Payment"}
          </Button>
        </div>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {serverError && (
          <p className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">{serverError}</p>
        )}
        <FormSelect
          label="Order"
          required
          value={orderId}
          error={errors.orderId}
          options={[
            { value: "", label: "Select an order…" },
            ...orders.map((o) => ({
              value: o.id,
              label: `${o.orderNumber} — ${o.title} (${o.client}) · ${formatMoney(o.remainingAmount, o.currency)} due`,
            })),
          ]}
          onChange={(e) => setOrderId(e.target.value)}
        />
        {order && (
          <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3 text-xs text-slate-400">
            Order total <span className="font-semibold text-white">{formatMoney(order.amount, order.currency)}</span>
            {" · "}Paid <span className="font-semibold text-emerald-400">{formatMoney(order.paidAmount, order.currency)}</span>
            {" · "}Remaining <span className="font-semibold text-amber-300">{formatMoney(order.remainingAmount, order.currency)}</span>
          </div>
        )}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormSelect
            label="Type"
            value={kind}
            options={[{ value: "payment", label: "Payment received" }, { value: "refund", label: "Refund returned" }]}
            onChange={(e) => setKind(e.target.value)}
          />
          <FormSelect label="Payment Method" value={method} options={PAYMENT_METHOD_OPTIONS} onChange={(e) => setMethod(e.target.value)} />
          <FormInput
            label="Amount"
            required
            type="number"
            min={0.01}
            step="0.01"
            value={amount}
            error={errors.amount}
            placeholder="0.00"
            onChange={(e) => setAmount(e.target.value)}
          />
          <FormInput label="Payment Reference" value={txRef} placeholder="e.g. TRX-2026-0012" onChange={(e) => setTxRef(e.target.value)} />
        </div>
        <DateTimeField
          label="Payment Date & Time"
          dateValue={date}
          timeValue={time}
          onDateChange={setDate}
          onTimeChange={setTime}
          hint="Defaults to now — 24-hour format"
        />
        <FormTextarea label="Internal Payment Notes" value={notes} rows={2} maxLength={600} placeholder="Optional notes about this transaction…" onChange={(e) => setNotes(e.target.value)} />
      </form>
    </Modal>
  );
}