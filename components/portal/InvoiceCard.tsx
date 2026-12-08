"use client";

import { motion } from "framer-motion";
import { FileText, Download, CreditCard } from "lucide-react";
import StatusBadge from "./StatusBadge";
import Button from "./Button";
import { formatCurrency, type DemoInvoice } from "@/lib/data/portal-demo";

type InvoiceCardProps = {
  invoice: DemoInvoice;
  index?: number;
  onView?: (invoice: DemoInvoice) => void;
  onPay?: (invoice: DemoInvoice) => void;
};

export default function InvoiceCard({ invoice, index = 0, onView, onPay }: InvoiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.4) }}
      className="lux-card group flex flex-col gap-4 p-5 sm:flex-row sm:items-center"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-300 transition-transform duration-300 group-hover:scale-105">
        <FileText className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-mono text-sm font-semibold text-white">{invoice.id}</p>
          <StatusBadge status={invoice.status} />
        </div>
        <p className="mt-1 truncate text-xs text-slate-500">
          {invoice.service} · Issued {invoice.date} · Due {invoice.dueDate}
        </p>
      </div>
      <div className="flex items-center justify-between gap-3 sm:justify-end">
        <p className="text-lg font-bold text-white">{formatCurrency(invoice.amount)}</p>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            icon={<Download className="h-3.5 w-3.5" />}
            onClick={() => onView?.(invoice)}
          >
            View
          </Button>
          {(invoice.status === "Pending" || invoice.status === "Overdue" || invoice.status === "Unpaid") && (
            <Button size="sm" variant="primary" icon={<CreditCard className="h-3.5 w-3.5" />} onClick={() => onPay?.(invoice)}>
              Pay Now
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
