"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  CalendarClock,
  CircleDollarSign,
  Clock,
  HandCoins,
  PackageCheck,
  ShoppingCart,
  TrendingUp,
  UserPlus,
  Users,
} from "lucide-react";
import {
  BarChart,
  Button,
  ComparisonChart,
  DataTable,
  DonutChart,
  HorizontalBarChart,
  LineChart,
  PageHeader,
  StatCard,
  StatusBadge,
} from "@/components/portal";
import type { Column } from "@/components/portal";
import { adminApi } from "@/lib/admin/api";
import { useAdminResource } from "@/lib/hooks/useAdminResource";
import { formatMoney } from "@/lib/admin/constants";
import { DeadlineBadge, PriorityPill } from "@/components/admin/fields";
import CatalogCounts from "@/components/admin/CatalogCounts";
import CustomerFormModal from "@/components/admin/CustomerFormModal";
import OrderFormModal, { type OrderCustomerOption } from "@/components/admin/OrderFormModal";
import PaymentFormModal, { type PaymentOrderOption } from "@/components/admin/PaymentFormModal";

const glassCard =
  "rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#171F33]/90 to-[#131A2B]/85 backdrop-blur-xl";

type DashboardData = {
  primaryCurrency: string;
  kpis: Record<string, number>;
  financial: {
    byCurrency: Record<string, { orderValue: number; paymentsReceived: number; refunds: number; outstanding: number; unpaidOrders: number; partialOrders: number; paidOrders: number; eligibleOrders: number }>;
    primaryCurrency: string;
    revenueThisMonth: number;
    revenueLastMonth: number;
    averageOrderValue: number;
  };
  charts: {
    monthlyPayments: { label: string; value: number }[];
    ordersByStatus: { key: string; label: string; value: number }[];
    ordersPerMonth: { label: string; value: number }[];
    topServices: { label: string; value: number }[];
    financialOverview: { label: string; orderValue: number; paymentsReceived: number }[];
  };
  upcomingDeliveries: Array<Record<string, unknown>>;
  recentOrders: Array<Record<string, unknown>>;
  recentActivity: Array<Record<string, unknown>>;
};

type Row = { id: string; orderNumber: string; client: string; title: string; service: string; amount: number; paidAmount: number; remainingAmount: number; currency: string; status: string; paymentStatus: string };

export default function AdminDashboardPage() {
  const { data, loading, refetch } = useAdminResource(() => adminApi.getDashboard() as Promise<DashboardData>, []);
  const { data: clientsData, refetch: refetchClients } = useAdminResource(() => adminApi.getClients(), []);
  const { data: ordersData, refetch: refetchOrders } = useAdminResource(() => adminApi.getOrders(), []);

  const [customerModal, setCustomerModal] = useState(false);
  const [orderModal, setOrderModal] = useState(false);
  const [paymentModal, setPaymentModal] = useState(false);

  const customers = ((clientsData?.clients ?? []) as Array<Record<string, unknown>>).map((c) => ({
    id: c.id as string,
    name: c.name as string,
    email: c.email as string,
    company: (c.company as string) || "",
  })) as OrderCustomerOption[];

  const paymentOrders = ((ordersData?.orders ?? []) as Array<Record<string, unknown>>)
    .filter((o) => o.status !== "Cancelled")
    .map((o) => ({
      id: o._id as string,
      orderNumber: o.orderNumber as string,
      title: o.title as string,
      client: o.client as string,
      amount: o.amount as number,
      paidAmount: o.paidAmount as number,
      remainingAmount: o.remainingAmount as number,
      currency: o.currency as string,
    })) as PaymentOrderOption[];

  const refreshAll = useCallback(() => {
    refetch();
    refetchClients();
    refetchOrders();
  }, [refetch, refetchClients, refetchOrders]);

  const k = data?.kpis;
  const cur = data?.financial?.primaryCurrency ?? "USD";
  const primary = data?.financial?.byCurrency?.[cur];

  const quickActions = [
    { title: "Add Customer", description: "Create a new customer record.", action: () => setCustomerModal(true), icon: <UserPlus className="h-5 w-5" />, accent: "border-violet-500/25 bg-violet-500/10 text-violet-400" },
    { title: "Create Order", description: "Start a new design order.", action: () => setOrderModal(true), icon: <ShoppingCart className="h-5 w-5" />, accent: "border-emerald-500/25 bg-emerald-500/10 text-emerald-400" },
    { title: "Record Payment", description: "Log a customer payment.", action: () => setPaymentModal(true), icon: <HandCoins className="h-5 w-5" />, accent: "border-amber-500/25 bg-amber-500/10 text-amber-400" },
    { title: "View All Orders", description: "Open the orders workspace.", href: "/admin/orders", icon: <ShoppingCart className="h-5 w-5" />, accent: "border-violet-500/25 bg-violet-500/10 text-violet-400" },
    { title: "View Customers", description: "Manage customer accounts.", href: "/admin/clients", icon: <Users className="h-5 w-5" />, accent: "border-sky-500/25 bg-sky-500/10 text-sky-400" },
  ];

  const orderColumns: Column<Row>[] = [
    { key: "orderNumber", label: "Order", render: (o) => <span className="font-mono text-xs font-semibold text-violet-300">{o.orderNumber}</span> },
    { key: "client", label: "Customer", render: (o) => <span className="font-medium text-white">{o.client}</span> },
    { key: "title", label: "Title", render: (o) => <span className="text-slate-300">{o.title}</span> },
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
  ];
  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Real-time business overview — every figure is computed from your database records."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="secondary" onClick={() => setCustomerModal(true)} icon={<UserPlus className="h-4 w-4" />}>
              Add Customer
            </Button>
            <Button variant="primary" onClick={() => setOrderModal(true)} icon={<ShoppingCart className="h-4 w-4" />}>
              Create Order
            </Button>
          </div>
        }
      />

      {/* TURELAX catalogue counts — real database figures */}
      <CatalogCounts />

      {/* Primary KPI cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Customers" value={loading ? "…" : String(k?.totalCustomers ?? 0)} icon={<Users className="h-5 w-5" />} accent="violet" index={0} />
        <StatCard label="Total Orders" value={loading ? "…" : String(k?.totalOrders ?? 0)} icon={<ShoppingCart className="h-5 w-5" />} accent="cyan" index={1} />
        <StatCard label="Active Orders" value={loading ? "…" : String(k?.activeOrders ?? 0)} icon={<Clock className="h-5 w-5" />} accent="emerald" index={2} />
        <StatCard label="Overdue Orders" value={loading ? "…" : String(k?.overdueOrders ?? 0)} icon={<AlertTriangle className="h-5 w-5" />} accent="amber" index={3} />
      </div>

      {/* Secondary order-status cards */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        {[
          { label: "Pending", value: k?.pendingOrders ?? 0, cls: "text-amber-300" },
          { label: "In Progress", value: k?.activeOrders ?? 0, cls: "text-sky-300" },
          { label: "Completed", value: k?.completedOrders ?? 0, cls: "text-emerald-300" },
          { label: "Delivered", value: k?.deliveredOrders ?? 0, cls: "text-violet-300" },
          { label: "Cancelled", value: k?.cancelledOrders ?? 0, cls: "text-slate-400" },
        ].map((item, i) => (
          <motion.div key={item.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className={`${glassCard} p-4 text-center`}>
            <p className={`text-2xl font-bold ${item.cls}`}>{loading ? "…" : item.value}</p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">{item.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Financial overview */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={`Total Order Value (${cur})`} value={loading ? "…" : formatMoney(primary?.orderValue ?? 0, cur)} icon={<CircleDollarSign className="h-5 w-5" />} accent="violet" index={0} />
        <StatCard label={`Payments Received (${cur})`} value={loading ? "…" : formatMoney(primary?.paymentsReceived ?? 0, cur)} icon={<HandCoins className="h-5 w-5" />} accent="emerald" index={1} />
        <StatCard label={`Outstanding (${cur})`} value={loading ? "…" : formatMoney(primary?.outstanding ?? 0, cur)} icon={<TrendingUp className="h-5 w-5" />} accent="amber" index={2} />
        <StatCard label={`Avg Order Value (${cur})`} value={loading ? "…" : formatMoney(data?.financial?.averageOrderValue ?? 0, cur)} icon={<PackageCheck className="h-5 w-5" />} accent="cyan" index={3} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Revenue This Month" value={loading ? "…" : formatMoney(data?.financial?.revenueThisMonth ?? 0, cur)} icon={<TrendingUp className="h-5 w-5" />} accent="emerald" index={0} />
        <StatCard label="Revenue Last Month" value={loading ? "…" : formatMoney(data?.financial?.revenueLastMonth ?? 0, cur)} icon={<TrendingUp className="h-5 w-5" />} accent="violet" index={1} />
        <StatCard label="Unpaid Orders" value={loading ? "…" : String(primary?.unpaidOrders ?? 0)} icon={<Clock className="h-5 w-5" />} accent="amber" index={2} />
        <StatCard label="Partially Paid" value={loading ? "…" : String(primary?.partialOrders ?? 0)} icon={<Clock className="h-5 w-5" />} accent="cyan" index={3} />
      </div>
      {/* Charts — all series computed from persisted records */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <LineChart
          title="Monthly Payments Received"
          subtitle={`Net received per month (last 12 months, ${cur})`}
          data={data?.charts?.monthlyPayments ?? []}
          formatValue={(v) => formatMoney(v, cur)}
          className="lg:col-span-2"
        />
        <BarChart
          title="Orders Created Per Month"
          subtitle="Order creation trend (business creation date)"
          data={data?.charts?.ordersPerMonth ?? []}
          color="#A855F7"
        />
        <DonutChart title="Orders by Status" subtitle="Current distribution across all statuses" data={data?.charts?.ordersByStatus ?? []} />
        <HorizontalBarChart
          title="Most Requested Design Services"
          subtitle="Service categories ranked by order count"
          data={data?.charts?.topServices ?? []}
          color="#EC4899"
        />
        <ComparisonChart
          title="Financial Overview"
          subtitle={`Order value vs payments received (${cur})`}
          data={(data?.charts?.financialOverview ?? []).map((m) => ({ label: m.label, value: m.orderValue, value2: m.paymentsReceived }))}
          formatValue={(v) => formatMoney(v, cur)}
          currency={cur}
        />
      </div>
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Recent Orders</h2>
          <Link href="/admin/orders" className="flex items-center gap-1 text-xs font-semibold text-violet-400 transition hover:text-violet-300">
            View all <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <DataTable<Row>
          columns={orderColumns}
          rows={(data?.recentOrders ?? []) as unknown as Row[]}
          rowKey={(o) => o.id}
          loading={loading}
          emptyMessage="No orders yet. Use Create Order to add the first one."
        />
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Upcoming Deliveries</h2>
          <span className="flex items-center gap-1.5 text-[10px] text-slate-500">
            <CalendarClock className="h-3.5 w-3.5" /> Nearest deadlines first
          </span>
        </div>
        {(data?.upcomingDeliveries ?? []).length === 0 ? (
          <div className={`${glassCard} flex flex-col items-center justify-center p-10 text-center`}>
            <CalendarClock className="h-8 w-8 text-slate-600" />
            <p className="mt-3 text-sm font-semibold text-slate-400">No deliveries scheduled</p>
            <p className="mt-1 text-xs text-slate-600">Orders with a delivery deadline will appear here.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {(data?.upcomingDeliveries ?? []).map((u, i) => {
              const row = u as Record<string, unknown>;
              return (
                <motion.div key={row.id as string} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                  <Link href={`/admin/orders/${row.id}`} className={`${glassCard} flex flex-wrap items-center gap-4 p-4 transition hover:border-violet-500/25`}>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-violet-300">{row.orderNumber as string}</span>
                        <PriorityPill priority={row.priority as string} />
                      </div>
                      <p className="mt-1 truncate text-sm font-semibold text-white">{row.title as string}</p>
                      <p className="text-xs text-slate-500">{row.client as string} · {formatMoney(row.amount as number, row.currency as string)}</p>
                    </div>
                    <div className="flex flex-col items-start gap-1.5">
                      <DeadlineBadge dueDate={row.dueDate as string} status={row.status as string} />
                      <StatusBadge status={(row.status as string).replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())} />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </section>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className={`${glassCard} p-6`}>
          <h3 className="text-sm font-semibold text-white">Recent Activity</h3>
          <ul className="mt-5 space-y-4">
            {(data?.recentActivity ?? []).length === 0 ? (
              <li className="text-xs text-slate-500">No activity recorded yet. Actions you take will appear here.</li>
            ) : (
              (data?.recentActivity ?? []).map((a) => {
                const item = a as Record<string, unknown>;
                return (
                  <li key={item.id as string} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-violet-500/25 bg-violet-500/10 text-violet-300">
                      {(item.type as string) === "payment" ? (
                        <HandCoins className="h-3.5 w-3.5" />
                      ) : (item.type as string) === "order" ? (
                        <ShoppingCart className="h-3.5 w-3.5" />
                      ) : (
                        <Users className="h-3.5 w-3.5" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs leading-relaxed text-slate-400">
                        <span className="font-semibold text-white">{item.action as string}</span>{" "}
                        <span className="text-violet-300">{item.target as string}</span>
                      </p>
                      <p className="mt-0.5 text-[10px] text-slate-600">{item.time as string} · by {item.actor as string}</p>
                    </div>
                  </li>
                );
              })
            )}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">Quick Actions</h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {quickActions.map((qa, i) => {
              const inner = (
                <div className={`${glassCard} group flex h-full items-start gap-4 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/15`}>
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${qa.accent}`}>{qa.icon}</span>
                  <div>
                    <p className="text-sm font-bold text-white">{qa.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500">{qa.description}</p>
                  </div>
                </div>
              );
              return (
                <motion.div key={qa.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                  {qa.href ? <Link href={qa.href}>{inner}</Link> : <button type="button" onClick={qa.action} className="w-full text-left">{inner}</button>}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <CustomerFormModal open={customerModal} onClose={() => setCustomerModal(false)} onSaved={() => { setCustomerModal(false); refreshAll(); }} />
      <OrderFormModal open={orderModal} onClose={() => setOrderModal(false)} onSaved={() => { setOrderModal(false); refreshAll(); }} customers={customers} onCustomersChanged={() => refetchClients()} />
      <PaymentFormModal open={paymentModal} onClose={() => setPaymentModal(false)} onSaved={() => { setPaymentModal(false); refreshAll(); }} orders={paymentOrders} />
    </div>
  );
}