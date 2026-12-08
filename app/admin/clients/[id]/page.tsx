"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CalendarDays, HandCoins, Mail, MapPin, Phone, Pencil, ShoppingCart, Users } from "lucide-react";
import { Button, DataTable, PageHeader, StatCard, StatusBadge, type Column } from "@/components/portal";
import { adminApi } from "@/lib/admin/api";
import { useAdminResource } from "@/lib/hooks/useAdminResource";
import { formatMoney } from "@/lib/admin/constants";
import CustomerFormModal, { type CustomerFormValues } from "@/components/admin/CustomerFormModal";
import { DeadlineBadge } from "@/components/admin/fields";
import { formatDateTime, toDateInputValue, toTimeInputValue } from "@/lib/admin/datetime";

const glassCard =
  "rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#171F33]/90 to-[#131A2B]/85 backdrop-blur-xl";

type ClientBundle = {
  client: {
    id: string;
    name: string;
    email: string;
    phone: string;
    company: string;
    country: string;
    city: string;
    address: string;
    customerType: string;
    ordersCount: number;
    totalInvoiced: number;
    totalPaid: number;
    outstandingBalance: number;
    status: string;
    archived: boolean;
    isActive: boolean;
    notes: string;
    joined: string;
    registeredAt: string;
    createdAt: string;
  };
  orderStats: { total: number; completed: number; active: number; cancelled: number; delivered: number; pending: number };
  totals: { totalInvoiced: number; totalPaid: number; outstandingBalance: number };
  orders: Array<Record<string, unknown>>;
  payments: Array<Record<string, unknown>>;
};

type OrderRow = {
  id: string;
  _id: string;
  orderNumber: string;
  title: string;
  service: string;
  amount: number;
  paidAmount: number;
  remainingAmount: number;
  currency: string;
  status: string;
  paymentStatus: string;
  orderDate: string;
  dueDate: string;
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
  txRef: string;
  order: string;
};

const orderColumns: Column<OrderRow>[] = [
  { key: "orderNumber", label: "Order", render: (o) => <span className="font-mono text-xs font-semibold uppercase text-violet-300">{o.orderNumber}</span> },
  { key: "title", label: "Title", render: (o) => (<div><p className="text-slate-200">{o.title}</p><p className="text-[11px] text-slate-600">{o.service}</p></div>) },
  {
    key: "amount",
    label: "Amount",
    render: (o) => (
      <div>
        <p className="font-semibold text-white">{formatMoney(o.amount, o.currency)}</p>
        <p className="text-[10px] text-amber-300">{formatMoney(o.remainingAmount, o.currency)} due</p>
      </div>
    ),
  },
  { key: "status", label: "Status", render: (o) => <StatusBadge status={o.status} /> },
  {
    key: "dueDate",
    label: "Delivery",
    render: (o) => (<div className="space-y-1"><span className="block text-slate-400">{o.dueDate ? toDateInputValue(o.dueDate).split("-").reverse().join("/") : "—"}</span><DeadlineBadge dueDate={o.dueDate} status={o.status} withLabel={false} /></div>),
  },
  {
    key: "actions",
    label: "",
    className: "text-right",
    render: (o) => (
      <Link href={`/admin/orders/${o._id}`} className="ml-auto flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.07] text-slate-500 transition hover:border-violet-500/40 hover:text-violet-300" aria-label={`View order ${o.orderNumber}`}>
        <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    ),
  },
];

const paymentColumns: Column<PaymentRow>[] = [
  { key: "kind", label: "Type", render: (p) => <StatusBadge status={p.kind} /> },
  { key: "date", label: "Date", render: (p) => <span className="text-slate-400">{p.date}</span> },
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
  { key: "order", label: "Order", render: (p) => <span className="font-mono text-xs text-slate-500">{p.order || "—"}</span> },
];
export default function AdminClientDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data, loading, error, refetch } = useAdminResource(
    () => adminApi.getClient(id) as Promise<ClientBundle>,
    [id]
  );
  const [editOpen, setEditOpen] = useState(false);

  const client = data?.client;
  const orderStats = data?.orderStats;
  const totals = data?.totals;

  const editValues: CustomerFormValues | null = client
    ? {
        id: client.id,
        name: client.name,
        email: client.email,
        phone: client.phone,
        company: client.company,
        country: client.country,
        city: client.city,
        address: client.address,
        customerType: client.customerType || "Individual",
        status: client.status || "Active",
        notes: client.notes || "",
        isActive: client.isActive,
        registeredDate: toDateInputValue(new Date(client.registeredAt || client.createdAt || Date.now())),
        registeredTime: toTimeInputValue(new Date(client.registeredAt || client.createdAt || Date.now())),
      }
    : null;

  if (loading) {
    return <div className="flex min-h-[40vh] items-center justify-center"><Users className="h-6 w-6 animate-spin text-violet-400" /></div>;
  }
  if (error || !client) {
    return (
      <div className="space-y-4">
        <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error || "Customer not found."}</p>
        <Link href="/admin/clients" className="inline-flex items-center gap-2 text-sm font-semibold text-violet-400 hover:text-violet-300">
          <ArrowLeft className="h-4 w-4" /> Back to customers
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link href="/admin/clients" className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-violet-300">
        <ArrowLeft className="h-4 w-4" /> All Customers
      </Link>

      <PageHeader
        title={client.name}
        badge={client.status}
        description={[client.company, client.customerType, client.city || client.country].filter(Boolean).join(" · ")}
        actions={
          <Button variant="secondary" onClick={() => setEditOpen(true)} icon={<Pencil className="h-4 w-4" />}>
            Edit Customer
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className={`${glassCard} p-6 lg:col-span-2`}>
          <h3 className="text-sm font-semibold text-white">Customer Information</h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-3 text-sm"><Mail className="h-4 w-4 text-violet-400" /><div><p className="text-[10px] uppercase tracking-wider text-slate-500">Email</p><p className="text-white">{client.email}</p></div></div>
            <div className="flex items-center gap-3 text-sm"><Phone className="h-4 w-4 text-violet-400" /><div><p className="text-[10px] uppercase tracking-wider text-slate-500">Phone</p><p className="text-white">{client.phone || "—"}</p></div></div>
            <div className="flex items-center gap-3 text-sm"><MapPin className="h-4 w-4 text-violet-400" /><div><p className="text-[10px] uppercase tracking-wider text-slate-500">Address</p><p className="text-white">{[client.address, client.city, client.country].filter(Boolean).join(", ") || "—"}</p></div></div>
            <div className="flex items-center gap-3 text-sm"><CalendarDays className="h-4 w-4 text-violet-400" /><div><p className="text-[10px] uppercase tracking-wider text-slate-500">Customer Since</p><p className="text-white">{client.joined}</p></div></div>
          </div>
          {client.notes && (
            <div className="mt-5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Internal Notes</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{client.notes}</p>
            </div>
          )}
        </motion.div>
        <div className={`${glassCard} p-6`}>
          <h3 className="text-sm font-semibold text-white">Financial Summary</h3>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex items-center justify-between"><dt className="text-slate-400">Total Invoiced</dt><dd className="text-lg font-bold text-white">{formatMoney(totals?.totalInvoiced ?? 0)}</dd></div>
            <div className="flex items-center justify-between"><dt className="text-slate-400">Total Paid</dt><dd className="font-semibold text-emerald-300">{formatMoney(totals?.totalPaid ?? 0)}</dd></div>
            <div className="flex items-center justify-between border-t border-white/[0.06] pt-3"><dt className="text-slate-400">Outstanding Balance</dt><dd className="text-lg font-bold text-amber-300">{formatMoney(totals?.outstandingBalance ?? 0)}</dd></div>
          </dl>
          <div className="mt-6 grid grid-cols-2 gap-3 text-center">
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3"><p className="text-xl font-bold text-white">{orderStats?.total ?? 0}</p><p className="mt-1 text-[10px] uppercase tracking-wider text-slate-500">Total Orders</p></div>
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3"><p className="text-xl font-bold text-emerald-300">{orderStats?.completed ?? 0}</p><p className="mt-1 text-[10px] uppercase tracking-wider text-slate-500">Completed</p></div>
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3"><p className="text-xl font-bold text-sky-300">{orderStats?.active ?? 0}</p><p className="mt-1 text-[10px] uppercase tracking-wider text-slate-500">Active</p></div>
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3"><p className="text-xl font-bold text-slate-400">{orderStats?.cancelled ?? 0}</p><p className="mt-1 text-[10px] uppercase tracking-wider text-slate-500">Cancelled</p></div>
          </div>
        </div>
      </div>
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Order History</h2>
          <Link href="/admin/orders" className="flex items-center gap-1 text-xs font-semibold text-violet-400 transition hover:text-violet-300">
            All orders <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <DataTable<OrderRow>
          columns={orderColumns}
          rows={(data?.orders ?? []) as unknown as OrderRow[]}
          rowKey={(o) => o._id || o.id}
          emptyMessage="No orders for this customer yet."
        />
      </section>

      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">Payment History</h2>
        <DataTable<PaymentRow>
          columns={paymentColumns}
          rows={(data?.payments ?? []) as unknown as PaymentRow[]}
          rowKey={(p) => p._id || p.id}
          emptyMessage="No payments recorded for this customer yet."
        />
      </section>

      <CustomerFormModal
        open={editOpen}
        initial={editValues}
        onClose={() => setEditOpen(false)}
        onSaved={() => {
          setEditOpen(false);
          refetch();
        }}
      />
    </div>
  );
}