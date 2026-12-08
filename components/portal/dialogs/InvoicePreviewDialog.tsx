"use client";

import { Download, CreditCard, Shield, Receipt } from "lucide-react";
import PremiumDialog from "./PremiumDialog";
import Button from "../Button";
import StatusBadge from "../StatusBadge";
import { formatCurrency } from "@/lib/client/api";
import type { DemoInvoice } from "@/lib/data/portal-demo";

type InvoicePreviewDialogProps = {
  open: boolean;
  onClose: () => void;
  invoice: DemoInvoice | null;
  onPay?: () => void;
};

export default function InvoicePreviewDialog({ open, onClose, invoice, onPay }: InvoicePreviewDialogProps) {
  if (!invoice) return null;

  const subtotal = invoice.items?.reduce((s, i) => s + i.qty * i.price, 0) ?? invoice.amount;
  const tax = Math.round(subtotal * 0.05 * 100) / 100;
  const total = invoice.amount;

  return (
    <PremiumDialog
      open={open}
      onClose={onClose}
      size="lg"
      title={`Invoice ${invoice.id}`}
      description={`Issued ${invoice.date} · Due ${invoice.dueDate || "—"}`}
      footer={
        <>
          <Button variant="ghost" size="sm" onClick={onClose}>Close</Button>
          <Button variant="outline" size="sm" icon={<Download className="h-3.5 w-3.5" />} href={`/api/client/invoices/${invoice.id}/download`}>
            Download PDF
          </Button>
          {(invoice.status === "Pending" || invoice.status === "Overdue" || invoice.status === "Unpaid") && onPay && (
            <Button variant="primary" size="sm" icon={<CreditCard className="h-3.5 w-3.5" />} onClick={onPay}>
              Pay Now
            </Button>
          )}
        </>
      }
    >
      <div className="lux-invoice-preview space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-gradient-to-br from-indigo-500/[0.06] to-transparent p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-500/25 bg-indigo-500/10">
              <Receipt className="h-5 w-5 text-indigo-400" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">{invoice.service}</p>
              <p className="text-xs text-zinc-500">SANA Digital</p>
            </div>
          </div>
          <StatusBadge status={invoice.status} />
        </div>

        <div>
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-wider text-zinc-600">Services</p>
          <div className="overflow-hidden rounded-xl border border-white/[0.06]">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/[0.06] bg-white/[0.02] text-left text-[10px] uppercase tracking-wider text-zinc-600">
                  <th className="px-4 py-3">Description</th>
                  <th className="px-4 py-3">Qty</th>
                  <th className="px-4 py-3 text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {(invoice.items ?? [{ description: invoice.service, qty: 1, price: invoice.amount }]).map((item, i) => (
                  <tr key={i} className="border-b border-white/[0.04] last:border-0">
                    <td className="px-4 py-3 text-zinc-300">{item.description}</td>
                    <td className="px-4 py-3 text-zinc-500">{item.qty}</td>
                    <td className="px-4 py-3 text-right font-medium text-zinc-200">{formatCurrency(item.qty * item.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="ml-auto max-w-xs space-y-2 text-sm">
          <div className="flex justify-between text-zinc-500"><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
          <div className="flex justify-between text-zinc-500"><span>Tax (est.)</span><span>{formatCurrency(tax)}</span></div>
          <div className="flex justify-between border-t border-white/[0.08] pt-2 text-base font-semibold text-white">
            <span>Total</span><span>{formatCurrency(total)}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-emerald-500/15 bg-emerald-500/[0.04] px-4 py-3 text-xs text-zinc-500">
          <Shield className="h-4 w-4 shrink-0 text-emerald-400" />
          Secure invoicing · Encrypted payment processing · PCI-compliant partners
        </div>
      </div>
    </PremiumDialog>
  );
}
