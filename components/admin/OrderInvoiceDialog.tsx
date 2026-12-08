"use client";

import { useEffect, useRef, useState } from "react";
import { Download, FileText, Loader2, Upload } from "lucide-react";
import Modal from "@/components/portal/Modal";
import Button from "@/components/portal/Button";
import { useToast } from "@/components/ui/Toast";
import { formatCurrency } from "@/lib/data/portal-demo";

type InvoiceInfo = {
  _id: string;
  id: string;
  order: string;
  client: string;
  amount: number;
  currency: string;
  date: string;
  status: string;
  hasFile: boolean;
  fileName: string;
  fileSize: number;
};

export type InvoiceOrderInfo = {
  _id: string;
  orderNumber: string;
  client: string;
  amount: number;
  currency: string;
};

/**
 * Invoice details dialog for one order (admin):
 * shows the linked primary invoice, lets the admin generate a missing
 * invoice and upload / replace / download the invoice file.
 */
export default function OrderInvoiceDialog({
  open,
  onClose,
  order,
  onChanged,
}: {
  open: boolean;
  onClose: () => void;
  order: InvoiceOrderInfo;
  onChanged?: () => void;
}) {
  const toast = useToast();
  const [invoice, setInvoice] = useState<InvoiceInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/invoices?orderId=${order._id}`, { credentials: "include" });
      const data = await res.json().catch(() => ({}));
      setInvoice(data.invoices?.[0] ?? null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (open) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, order._id]);

  async function generate() {
    setBusy(true);
    try {
      const res = await fetch("/api/admin/invoices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ orderId: order._id }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error("Invoice error", data.error || "Could not create the invoice.");
        return;
      }
      toast.success("Invoice ready", data.created ? "Invoice created and linked to the order." : "Existing invoice reused.");
      await load();
      onChanged?.();
    } finally {
      setBusy(false);
    }
  }

  async function upload(file: File) {
    if (!invoice) return;
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch(`/api/admin/invoices/${invoice._id}/file`, {
        method: "POST",
        credentials: "include",
        body: fd,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error("Upload failed", data.error || "Please try again.");
        return;
      }
      toast.success("File saved", "Invoice file uploaded successfully.");
      await load();
      onChanged?.();
    } finally {
      setBusy(false);
    }
  }
  return (
    <Modal
      open={open}
      onClose={busy ? () => {} : onClose}
      title="Invoice"
      description={`Invoice details for order ${order.orderNumber}.`}
      size="form-sm"
      footer={
        <div className="flex flex-wrap items-center justify-end gap-2">
          <Button variant="ghost" onClick={onClose} disabled={busy}>
            Close
          </Button>
          {invoice && (
            <>
              <Button variant="secondary" onClick={() => fileRef.current?.click()} disabled={busy} icon={<Upload className="h-4 w-4" />}>
                {invoice.hasFile ? "Replace File" : "Upload File"}
              </Button>
              <Button variant="primary" href={`/api/admin/invoices/${invoice._id}/file`} icon={<Download className="h-4 w-4" />}>
                Download File
              </Button>
            </>
          )}
        </div>
      }
    >
      <div className="space-y-4">
        {loading ? (
          <p className="flex items-center gap-2 py-6 text-sm text-slate-400">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading invoice…
          </p>
        ) : !invoice ? (
          <div className="space-y-3 py-2">
            <p className="text-sm text-slate-400">
              No invoice is linked to this order yet. Generate one now — the invoice will use the order&apos;s customer,
              amount and currency.
            </p>
            <Button variant="primary" onClick={generate} disabled={busy} icon={busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileText className="h-4 w-4" />}>
              {busy ? "Generating…" : "Generate Invoice"}
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 text-sm">
              <div>
                <p className="text-xs text-slate-500">Invoice</p>
                <p className="font-semibold text-white">{invoice.id}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Order</p>
                <p className="font-semibold text-white">{invoice.order || order.orderNumber}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Customer</p>
                <p className="font-semibold text-white">{invoice.client || order.client}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Amount</p>
                <p className="font-semibold text-white">
                  {formatCurrency(invoice.amount)} {invoice.currency}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Invoice Date</p>
                <p className="font-semibold text-white">{invoice.date}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Status</p>
                <p className="font-semibold text-white">{invoice.status}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
              <FileText className="h-5 w-5 shrink-0 text-violet-300" />
              <div className="min-w-0">
                <p className="text-xs text-slate-500">File</p>
                <p className="truncate text-sm font-semibold text-white">
                  {invoice.hasFile ? invoice.fileName : "No file uploaded — download uses the generated invoice."}
                </p>
              </div>
            </div>
          </div>
        )}
        <input
          ref={fileRef}
          type="file"
          accept=".pdf,.jpg,.jpeg,.png"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) upload(f);
            e.target.value = "";
          }}
        />
      </div>
    </Modal>
  );
}