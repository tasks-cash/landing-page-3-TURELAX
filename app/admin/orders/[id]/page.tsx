"use client";

import { use, useCallback, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CalendarClock, HandCoins, Loader2, Pencil, Save } from "lucide-react";
import { Button, DataTable, PageHeader, StatusBadge, type Column } from "@/components/portal";
import { adminApi } from "@/lib/admin/api";
import { useAdminResource } from "@/lib/hooks/useAdminResource";
import { formatMoney, ORDER_STATUS_OPTIONS } from "@/lib/admin/constants";
import { DeadlineBadge, PriorityPill } from "@/components/admin/fields";
import OrderFormModal, { type OrderCustomerOption, type OrderFormValues } from "@/components/admin/OrderFormModal";
import PaymentFormModal, { type PaymentOrderOption } from "@/components/admin/PaymentFormModal";
import { formatDateTime, toDateInputValue, toTimeInputValue } from "@/lib/admin/datetime";
import { useToast } from "@/components/ui/Toast";

type OrderDetail = {
  id: string;
  _id: string;
  orderNumber: string;
  clientId: string;
  client: string;
  title: string;
  service: string;
  description: string;
  amount: number;
  paidAmount: number;
  remainingAmount: number;
  totalRefunded: number;
  currency: string;
  status: string;
  paymentStatus: string;
  priority: string;
  orderDate: string;
  dueDate: string;
  deliveredAt: string;
  adminNotes: string;
  customerNotes: string;
};

type PaymentRow = {
  id: string;
  _id: string;
  kind: string;
  method: string;
  amount: number;
  currency: string;
  status: string;
  date: string;
  dateIso: string;
  txRef: string;
  notes: string;
};

export default function AdminOrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const toast = useToast();
  const { data, loading, error, refetch } = useAdminResource(
    () => adminApi.getOrder(id) as Promise<{ order: OrderDetail; payments: PaymentRow[] }>,
    [id]
  );
  const { data: clientsData, refetch: refetchClients } = useAdminResource(() => adminApi.getClients(), []);

  const [editModal, setEditModal] = useState(false);
  const [paymentModal, setPaymentModal] = useState(false);
  const [savingStatus, setSavingStatus] = useState(false);

  const order = data?.order;
  const payments = (data?.payments ?? []) as PaymentRow[];

  const customers = ((clientsData?.clients ?? []) as Array<Record<string, unknown>>).map((c) => ({
    id: c.id as string,
    name: c.name as string,
    email: c.email as string,
    company: (c.company as string) || "",
  })) as OrderCustomerOption[];

  const openEditValues: Partial<OrderFormValues> | null = order
    ? {
        id: order._id,
        clientId: order.clientId,
        title: order.title,
        service: order.service,
        description: order.description,
        amount: String(order.amount),
        currency: order.currency,
        status: order.status.toLowerCase().replace(/ /g, "_"),
        priority: order.priority.toLowerCase(),
        orderDate: toDateInputValue(order.orderDate),
        orderTime: toTimeInputValue(order.orderDate),
        dueDate: toDateInputValue(order.dueDate),
        dueTime: toTimeInputValue(order.dueDate),
        deliveredAtDate: toDateInputValue(order.deliveredAt),
        deliveredAtTime: toTimeInputValue(order.deliveredAt),
        adminNotes: order.adminNotes,
        customerNotes: order.customerNotes,
      }
    : null;

  const paymentOrders: PaymentOrderOption[] = order
    ? [
        {
          id: order._id,
          orderNumber: order.orderNumber,
          title: order.title,
          client: order.client,
          amount: order.amount,
          paidAmount: order.paidAmount,
          remainingAmount: order.remainingAmount,
          currency: order.currency,
        },
      ]
    : [];

  const quickStatus = useCallback(
    async (status: string) => {
      setSavingStatus(true);
      try {
        const res = await fetch(`/api/admin/orders/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ status }),
        });
        if (!res.ok) {
          const d = await res.json().catch(() => ({}));
          toast.error("Status update failed", d.error || "Please try again.");
        } else {
          toast.success("Status updated", `Order marked as ${status.replace(/_/g, " ")}.`);
          refetch();
        }
      } catch {
        toast.error("Status update failed", "Network error.");
      } finally {
        setSavingStatus(false);
      }
    },
    [id, refetch, toast]
  );

  const paymentColumns: Column<PaymentRow>[] = [
    { key: "kind", label: "Type", render: (p) => <StatusBadge status={p.kind} /> },
    { key: "date", label: "Date", render: (p) => <span className="text-slate-400">{formatDateTime(p.dateIso)}</span> },
    { key: "method", label: "Method", render: (p) => <span className="text-slate-300">{p.method}</span> },
    {
      key: "amount",
      label: "Amount",
      render: (p) => (
        <span className={`font-semibold ${p.kind === "Refund" ? "text-rose-300" : "text-emerald-300"}`}>
          {p.kind === "Refund" ? "−" : "+"}
          {formatMoney(p.amount, p.currency)}
        </span>
      ),
    },
    { key: "status", label: "Status", render: (p) => <StatusBadge status={p.status} /> },
    { key: "txRef", label: "Reference", render: (p) => <span className="font-mono text-xs text-slate-500">{p.txRef || "—"}</span> },
  ];
  if (loading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-violet-400" />
      </div>
    );
  }
  if (error || !order) {
    return (
      <div className="space-y-4">
        <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error || "Order not found."}</p>
        <Link href="/admin/orders" className="inline-flex items-center gap-2 text-sm font-semibold text-violet-400 hover:text-violet-300">
          <ArrowLeft className="h-4 w-4" /> Back to orders
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link href="/admin/orders" className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-violet-300">
        <ArrowLeft className="h-4 w-4" /> All Orders
      </Link>

      <PageHeader
        title={order.title || order.service}
        badge={order.orderNumber}
        description={`${order.service} · ${order.client}`}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="secondary" onClick={() => setEditModal(true)} icon={<Pencil className="h-4 w-4" />}>
              Edit Order
            </Button>
            <Button variant="primary" onClick={() => setPaymentModal(true)} icon={<HandCoins className="h-4 w-4" />}>
              Record Payment
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#171F33]/90 to-[#131A2B]/85 p-6 lg:col-span-2">
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status={order.status} />
            <StatusBadge status={order.paymentStatus} />
            <PriorityPill priority={order.priority} />
            <DeadlineBadge dueDate={order.dueDate} status={order.status} />
          </div>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Order Creation (editable)</p>
              <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-white">
                <CalendarClock className="h-3.5 w-3.5 text-violet-400" />
                {formatDateTime(order.orderDate)}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Delivery Deadline</p>
              <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-white">
                <CalendarClock className="h-3.5 w-3.5 text-amber-400" />
                {formatDateTime(order.dueDate)}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Actual Delivery</p>
              <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-white">
                <CalendarClock className="h-3.5 w-3.5 text-emerald-400" />
                {order.deliveredAt ? formatDateTime(order.deliveredAt) : "—"}
              </p>
            </div>
          </div>
          {order.description && (
            <div className="mt-5 border-t border-white/[0.06] pt-4">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Description</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{order.description}</p>
            </div>
          )}
          {order.adminNotes && (
            <div className="mt-4 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Internal Notes</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{order.adminNotes}</p>
            </div>
          )}
          {order.customerNotes && (
            <div className="mt-3 rounded-xl border border-violet-500/20 bg-violet-500/[0.06] p-4">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-violet-300">Customer Notes</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{order.customerNotes}</p>
            </div>
          )}
        </div>
        <div className="rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#171F33]/90 to-[#131A2B]/85 p-6">
          <h3 className="text-sm font-semibold text-white">Financials</h3>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-slate-400">Order Total</dt>
              <dd className="text-lg font-bold text-white">{formatMoney(order.amount, order.currency)}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-slate-400">Paid</dt>
              <dd className="font-semibold text-emerald-300">{formatMoney(order.paidAmount, order.currency)}</dd>
            </div>
            {order.totalRefunded > 0 && (
              <div className="flex items-center justify-between">
                <dt className="text-slate-400">Refunded</dt>
                <dd className="font-semibold text-rose-300">−{formatMoney(order.totalRefunded, order.currency)}</dd>
              </div>
            )}
            <div className="flex items-center justify-between border-t border-white/[0.06] pt-3">
              <dt className="text-slate-400">Remaining Balance</dt>
              <dd className="text-lg font-bold text-amber-300">{formatMoney(order.remainingAmount, order.currency)}</dd>
            </div>
          </dl>

          <div className="mt-6">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-500">Quick status change</p>
            <select
              value={order.status.toLowerCase().replace(/ /g, "_")}
              disabled={savingStatus}
              onChange={(e) => quickStatus(e.target.value)}
              className="w-full rounded-xl border border-white/[0.08] bg-[#131A2B] px-3 py-2.5 text-sm text-white focus:border-violet-500/40 focus:outline-none"
            >
              {ORDER_STATUS_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            {savingStatus && (
              <p className="mt-2 flex items-center gap-1.5 text-[11px] text-slate-500">
                <Loader2 className="h-3 w-3 animate-spin" /> Saving…
              </p>
            )}
          </div>
        </div>
      </div>
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Payment History</h2>
          <Button variant="secondary" onClick={() => setPaymentModal(true)} icon={<HandCoins className="h-4 w-4" />}>
            Record Payment
          </Button>
        </div>
        <DataTable<PaymentRow>
          columns={paymentColumns}
          rows={payments}
          rowKey={(p) => p._id || p.id}
          emptyMessage="No payments recorded yet. Use Record Payment to add the first one."
        />
      </section>

      <OrderFormModal
        open={editModal}
        onClose={() => setEditModal(false)}
        initial={openEditValues}
        customers={customers}
        onCustomersChanged={() => refetchClients()}
        onSaved={() => {
          setEditModal(false);
          refetch();
          refetchClients();
        }}
      />
      <PaymentFormModal
        open={paymentModal}
        onClose={() => setPaymentModal(false)}
        orders={paymentOrders}
        presetOrderId={order._id}
        onSaved={() => {
          setPaymentModal(false);
          refetch();
        }}
      />
    </div>
  );
}