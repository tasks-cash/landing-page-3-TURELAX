"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Eye, Pencil, Plus, Receipt, ShoppingCart, AlertTriangle, Clock, DollarSign, Loader } from "lucide-react";
import {
  Button,
  DataTable,
  PageHeader,
  SearchFilterBar,
  StatCard,
  StatusBadge,
} from "@/components/portal";
import type { Column } from "@/components/portal";
import { adminApi } from "@/lib/admin/api";
import { useAdminResource } from "@/lib/hooks/useAdminResource";
import { formatMoney } from "@/lib/admin/constants";
import { DeadlineBadge, PriorityPill } from "@/components/admin/fields";
import OrderFormModal, { type OrderCustomerOption, type OrderFormValues } from "@/components/admin/OrderFormModal";
import OrderInvoiceDialog, { type InvoiceOrderInfo } from "@/components/admin/OrderInvoiceDialog";
import { toDateInputValue, toTimeInputValue } from "@/lib/admin/datetime";

type AdminOrder = {
  id: string;
  _id: string;
  orderNumber: string;
  isSimulated?: boolean;
  clientId: string;
  client: string;
  title: string;
  service: string;
  amount: number;
  paidAmount: number;
  remainingAmount: number;
  currency: string;
  status: string;
  paymentStatus: string;
  priority: string;
  orderDate: string;
  dueDate: string;
  description: string;
  adminNotes: string;
  customerNotes: string;
};

const filters = ["All", "Pending", "In Progress", "Under Review", "Revision Requested", "Completed", "Delivered", "Cancelled"];

export default function AdminOrdersPage() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [orderModal, setOrderModal] = useState(false);
  const [editing, setEditing] = useState<Partial<OrderFormValues> | null>(null);
  const [invoiceOrder, setInvoiceOrder] = useState<InvoiceOrderInfo | null>(null);

  const { data, loading, error, refetch } = useAdminResource(
    () =>
      adminApi.getOrders({
        status: activeFilter !== "All" ? activeFilter : undefined,
        q: search || undefined,
        from: fromDate || undefined,
        to: toDate || undefined,
      }),
    [activeFilter, search, fromDate, toDate]
  );
  const { data: clientsData, refetch: refetchClients } = useAdminResource(() => adminApi.getClients(), []);

  const orders = (data?.orders ?? []) as unknown as AdminOrder[];
  const customers = ((clientsData?.clients ?? []) as Array<Record<string, unknown>>).map((c) => ({
    id: c.id as string,
    name: c.name as string,
    email: c.email as string,
    company: (c.company as string) || "",
  })) as OrderCustomerOption[];

  const pendingCount = orders.filter((o) => o.status === "Pending").length;
  const inProgressCount = orders.filter((o) => o.status === "In Progress").length;
  const overdueCount = orders.filter(
    (o) => o.status !== "Completed" && o.status !== "Delivered" && o.status !== "Cancelled" && o.dueDate && new Date(o.dueDate).getTime() < Date.now()
  ).length;
  const orderRevenue = orders.filter((o) => o.status !== "Cancelled").reduce((sum, o) => sum + o.amount, 0);

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((o) => {
      const matchesFilter = activeFilter === "All" || o.status === activeFilter;
      const matchesSearch =
        q === "" ||
        o.client.toLowerCase().includes(q) ||
        o.title.toLowerCase().includes(q) ||
        o.service.toLowerCase().includes(q) ||
        o.orderNumber.toLowerCase().includes(q);
      return matchesFilter && matchesSearch;
    });
  }, [orders, search, activeFilter]);

  function openEdit(o: AdminOrder) {
    setEditing({
      id: o._id,
      clientId: o.clientId,
      title: o.title,
      service: o.service,
      description: o.description,
      amount: String(o.amount),
      currency: o.currency,
      status: o.status.toLowerCase().replace(/ /g, "_"),
      priority: o.priority.toLowerCase(),
      orderDate: toDateInputValue(o.orderDate),
      orderTime: toTimeInputValue(o.orderDate),
      dueDate: toDateInputValue(o.dueDate),
      dueTime: toTimeInputValue(o.dueDate),
      adminNotes: o.adminNotes,
      customerNotes: o.customerNotes,
    });
    setOrderModal(true);
  }
  const columns: Column<AdminOrder>[] = [
    { key: "orderNumber", label: "Order ID", render: (o) => (<span className="inline-flex items-center gap-1.5"><span className="font-mono text-xs font-semibold uppercase text-violet-300">{o.orderNumber}</span>{o.isSimulated && (<span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-sky-300">Simulated</span>)}</span>) },
    { key: "client", label: "Customer", render: (o) => <span className="font-medium text-white">{o.client}</span> },
    { key: "title", label: "Service", render: (o) => (<div><p className="text-slate-300">{o.title}</p><p className="mt-0.5 text-[11px] text-slate-600">{o.service}</p></div>) },
    {
      key: "amount",
      label: "Total",
      render: (o) => (
        <div>
          <p className="font-semibold text-white">{formatMoney(o.amount, o.currency)}</p>
          <p className="text-[10px] text-emerald-300">Paid {formatMoney(o.paidAmount, o.currency)}</p>
          <p className="text-[10px] text-amber-300">Due {formatMoney(o.remainingAmount, o.currency)}</p>
        </div>
      ),
    },
    { key: "paymentStatus", label: "Payment", render: (o) => <StatusBadge status={o.paymentStatus} /> },
    { key: "status", label: "Status", render: (o) => <StatusBadge status={o.status} /> },
    { key: "orderDate", label: "Created", render: (o) => <span className="text-slate-400">{toDateInputValue(o.orderDate).split("-").reverse().join("/")}</span> },
    {
      key: "dueDate",
      label: "Delivery",
      render: (o) => (
        <div className="space-y-1">
          <span className="block text-slate-400">{o.dueDate ? toDateInputValue(o.dueDate).split("-").reverse().join("/") : "—"}</span>
          <DeadlineBadge dueDate={o.dueDate} status={o.status} withLabel={false} />
        </div>
      ),
    },
    { key: "priority", label: "Priority", render: (o) => <PriorityPill priority={o.priority} /> },
    {
      key: "actions",
      label: "Actions",
      className: "text-right",
      render: (o) => (
        <div className="ml-auto flex items-center justify-end gap-1.5">
          <button type="button" onClick={() => openEdit(o)} aria-label={`Edit order ${o.orderNumber}`} className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.07] text-slate-500 transition hover:border-violet-500/40 hover:text-violet-300">
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <Link href={`/admin/orders/${o._id || o.id}`} aria-label={`View order ${o.orderNumber}`} className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.07] text-slate-500 transition hover:border-violet-500/40 hover:text-violet-300">
            <Eye className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={() =>
              setInvoiceOrder({
                _id: o._id || o.id,
                orderNumber: o.orderNumber,
                client: o.client,
                amount: o.amount,
                currency: o.currency,
              })
            }
            aria-label={`Invoice for order ${o.orderNumber}`}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.07] text-slate-500 transition hover:border-violet-500/40 hover:text-violet-300"
          >
            <Receipt className="h-3.5 w-3.5" />
          </button>
        </div>
      ),
    },
  ];
  return (
    <div className="space-y-6">
      <PageHeader
        title="Orders"
        badge={`${orders.length} total`}
        description="Create and manage design orders — dates, pricing, status, and payments."
        actions={
          <Button variant="primary" onClick={() => { setEditing(null); setOrderModal(true); }} icon={<Plus className="h-4 w-4" />}>
            Create Order
          </Button>
        }
      />
      {error && <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</p>}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Orders" value={String(orders.length)} icon={<ShoppingCart className="h-5 w-5" />} accent="violet" index={0} />
        <StatCard label="Pending" value={String(pendingCount)} icon={<Clock className="h-5 w-5" />} accent="amber" index={1} />
        <StatCard label="Overdue" value={String(overdueCount)} icon={<AlertTriangle className="h-5 w-5" />} accent="amber" index={2} />
        <StatCard label="Order Value (excl. cancelled)" value={formatMoney(orderRevenue)} icon={<DollarSign className="h-5 w-5" />} accent="emerald" index={3} />
      </div>

      <SearchFilterBar
        placeholder="Search by order, customer, or service…"
        filters={filters}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        search={search}
        onSearchChange={setSearch}
      />

      <div className="flex flex-wrap items-end gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-400">Creation date from</label>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-sm text-white focus:border-violet-500/40 focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-400">Creation date to</label>
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-sm text-white focus:border-violet-500/40 focus:outline-none"
          />
        </div>
        {(fromDate || toDate) && (
          <Button variant="ghost" onClick={() => { setFromDate(""); setToDate(""); }}>
            Clear dates
          </Button>
        )}
      </div>

      <DataTable<AdminOrder> columns={columns} rows={rows} rowKey={(o) => o._id || o.id} loading={loading} emptyMessage="No orders found. Use “Create Order” to add one." />

      <OrderFormModal
        open={orderModal}
        onClose={() => setOrderModal(false)}
        initial={editing}
        customers={customers}
        onCustomersChanged={() => refetchClients()}
        onSaved={() => {
          setOrderModal(false);
          setEditing(null);
          refetch();
          refetchClients();
        }}
      />

      {invoiceOrder && (
        <OrderInvoiceDialog
          open
          onClose={() => setInvoiceOrder(null)}
          order={invoiceOrder}
          onChanged={refetch}
        />
      )}
    </div>
  );
}