import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Order } from "@/lib/models/Order";
import { Payment } from "@/lib/models/Payment";
import { User } from "@/lib/models/User";
import { ActivityLog } from "@/lib/models/ActivityLog";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { buildClientNameMap, resolveClientName } from "@/lib/admin/helpers";
import { computeOrderFinancials, round2 } from "@/lib/admin/finance";
import { monthKey, last12Months, deadlineState, deadlineLabel } from "@/lib/admin/datetime";
import { formatRelativeTime } from "@/lib/utils/format";

/**
 * Real business overview for the admin dashboard — every figure is
 * aggregated from persisted database records. Multi-currency safety:
 * totals are grouped per currency; chart series use the primary currency
 * (the highest-value order currency). No hardcoded statistics.
 */
export async function GET(req: NextRequest) {
  try {
    requireAdminFromRequest(req);
    await connectDB();

    const now = new Date();
    const nowMs = now.getTime();
    const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
    const lastMonthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1));
    const months = last12Months(now);
    const monthKeys = months.map((m) => m.key);

    const [orders, payments, totalCustomers, newCustomersThisMonth, logs] = await Promise.all([
      Order.find().sort({ orderDate: -1, createdAt: -1 }).limit(2000).lean(),
      Payment.find().sort({ date: -1 }).limit(4000).lean(),
      User.countDocuments({ role: "client" }),
      User.countDocuments({ role: "client", createdAt: { $gte: monthStart } }),
      ActivityLog.find().sort({ createdAt: -1 }).limit(12).lean(),
    ]);

    const nameMap = await buildClientNameMap(orders.map((o) => o.clientId));

    const DONE = ["completed", "delivered", "cancelled"];
    const kpis = {
      totalCustomers,
      totalOrders: orders.length,
      activeOrders: 0,
      pendingOrders: 0,
      completedOrders: 0,
      deliveredOrders: 0,
      cancelledOrders: 0,
      revisionOrders: 0,
      overdueOrders: 0,
      newCustomersThisMonth,
      ordersCreatedThisMonth: 0,
      ordersDeliveredThisMonth: 0,
    };

    type Cur = {
      orderValue: number;
      paymentsReceived: number;
      refunds: number;
      outstanding: number;
      unpaidOrders: number;
      partialOrders: number;
      paidOrders: number;
      eligibleOrders: number;
    };
    const byCurrency: Record<string, Cur> = {};
    const cur = (c: string): Cur => {
      const key = (c || "USD").toUpperCase();
      if (!byCurrency[key]) {
        byCurrency[key] = {
          orderValue: 0,
          paymentsReceived: 0,
          refunds: 0,
          outstanding: 0,
          unpaidOrders: 0,
          partialOrders: 0,
          paidOrders: 0,
          eligibleOrders: 0,
        };
      }
      return byCurrency[key];
    };

    const payByOrder = new Map<string, Array<{ amount: number; status?: string; kind?: string; date?: Date }>>();
    for (const p of payments as Array<{ orderId?: unknown; amount: number; status?: string; kind?: string; date?: Date }>) {
      if (!p.orderId) continue;
      const key = String(p.orderId);
      if (!payByOrder.has(key)) payByOrder.set(key, []);
      payByOrder.get(key)!.push(p);
    }

    const upcoming: Array<Record<string, unknown>> = [];
    for (const o of orders as Array<Record<string, unknown>>) {
      const status = (o.status as string) || "pending";
      const amount = (o.amount as number) || 0;
      const currency = ((o.currency as string) || "USD").toUpperCase();
      const orderDate = new Date((o.orderDate as Date) ?? (o.createdAt as Date));
      const due = o.dueDate ? new Date(o.dueDate as Date) : null;

      if (status === "pending") kpis.pendingOrders += 1;
      else if (status === "completed") kpis.completedOrders += 1;
      else if (status === "delivered") kpis.deliveredOrders += 1;
      else if (status === "cancelled") kpis.cancelledOrders += 1;
      else if (status === "revision_requested") kpis.revisionOrders += 1;
      else kpis.activeOrders += 1;

      if (!DONE.includes(status) && due && due.getTime() < nowMs) kpis.overdueOrders += 1;
      if (orderDate.getTime() >= monthStart.getTime()) kpis.ordersCreatedThisMonth += 1;
      if (o.deliveredAt && new Date(o.deliveredAt as Date).getTime() >= monthStart.getTime()) {
        kpis.ordersDeliveredThisMonth += 1;
      }

      // Financial totals exclude simulated records — simulated activity must
      // never mix into actual revenue analytics.
      if (!o.isSimulated) {
        const fin = computeOrderFinancials(amount, payByOrder.get(String(o._id)) ?? []);
        const c = cur(currency);
        if (status !== "cancelled") {
          c.orderValue = round2(c.orderValue + amount);
          c.eligibleOrders += 1;
        }
        c.paymentsReceived = round2(c.paymentsReceived + fin.totalPayments);
        c.refunds = round2(c.refunds + fin.totalRefunds);
        c.outstanding = round2(c.outstanding + (status === "cancelled" ? 0 : fin.remaining));
        if (fin.paymentStatus === "paid") c.paidOrders += 1;
        else if (fin.paymentStatus === "partial") c.partialOrders += 1;
        else if (fin.paymentStatus === "unpaid" && status !== "cancelled") c.unpaidOrders += 1;
      }

      if (due && !DONE.includes(status)) {
        upcoming.push({
          id: String(o._id),
          orderNumber: o.orderNumber || String(o._id).slice(-6).toUpperCase(),
          client: resolveClientName(nameMap, o.clientId),
          title: (o.title as string) || (o.service as string),
          service: o.service,
          dueDate: due.toISOString(),
          dueState: deadlineState(due, status, nowMs),
          dueLabel: deadlineLabel(due, nowMs),
          status,
          priority: (o.priority as string) || "normal",
          amount,
          currency,
        });
      }
    }
    /* SERIES */
    // Chart series use the primary currency (highest order value); other
    // currencies remain available in financial.byCurrency and are never
    // summed into the primary totals.
    const currencyKeys = Object.keys(byCurrency);
    const primaryCurrency =
      currencyKeys.sort((a, b) => byCurrency[b].orderValue - byCurrency[a].orderValue)[0] || "USD";

    const monthlyPayments = new Map<string, number>(monthKeys.map((k) => [k, 0]));
    const financialOverview = new Map<string, { orderValue: number; paymentsReceived: number }>(
      monthKeys.map((k) => [k, { orderValue: 0, paymentsReceived: 0 }])
    );
    for (const p of payments as Array<{ amount: number; status?: string; kind?: string; date?: Date; currency?: string }>) {
      if (p.status !== "completed") continue;
      if ((p.currency || "USD").toUpperCase() !== primaryCurrency) continue;
      const d = p.date ? new Date(p.date) : null;
      if (!d) continue;
      const key = monthKey(d);
      if (!monthlyPayments.has(key)) continue;
      const signed = p.kind === "refund" ? -(p.amount || 0) : p.amount || 0;
      monthlyPayments.set(key, round2(monthlyPayments.get(key)! + signed));
      const fo = financialOverview.get(key)!;
      fo.paymentsReceived = round2(fo.paymentsReceived + signed);
    }
    for (const o of orders as Array<Record<string, unknown>>) {
      if (o.status === "cancelled" || o.isSimulated) continue;
      if (((o.currency as string) || "USD").toUpperCase() !== primaryCurrency) continue;
      const d = new Date((o.orderDate as Date) ?? (o.createdAt as Date));
      const key = monthKey(d);
      if (!financialOverview.has(key)) continue;
      const fo = financialOverview.get(key)!;
      fo.orderValue = round2(fo.orderValue + ((o.amount as number) || 0));
    }

    const statusLabels: Record<string, string> = {
      pending: "Pending",
      accepted: "Accepted",
      in_progress: "In Progress",
      review: "Under Review",
      revision_requested: "Revision Requested",
      completed: "Completed",
      delivered: "Delivered",
      cancelled: "Cancelled",
    };
    const ordersByStatus = Object.keys(statusLabels).map((key) => ({ key, label: statusLabels[key], value: 0 }));
    const statusIndex = new Map(ordersByStatus.map((s) => [s.key, s]));
    const ordersPerMonth = new Map<string, number>(monthKeys.map((k) => [k, 0]));
    const serviceCounts = new Map<string, number>();
    for (const o of orders as Array<Record<string, unknown>>) {
      const s = statusIndex.get((o.status as string) || "pending");
      if (s) s.value += 1;
      const d = new Date((o.orderDate as Date) ?? (o.createdAt as Date));
      const key = monthKey(d);
      if (ordersPerMonth.has(key)) ordersPerMonth.set(key, ordersPerMonth.get(key)! + 1);
      const svc = (o.service as string) || "Other Design Services";
      serviceCounts.set(svc, (serviceCounts.get(svc) ?? 0) + 1);
    }
    const topServices = [...serviceCounts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([label, value]) => ({ label, value }));

    // "Revenue" = payments received during the month (not orders created).
    const revenueThisMonth = monthlyPayments.get(monthKey(now)) ?? 0;
    const revenueLastMonth = monthlyPayments.get(monthKey(lastMonthStart)) ?? 0;
    /* FINAL */
    const recentOrders = (orders as Array<Record<string, unknown>>).slice(0, 6).map((o) => {
      const fin = computeOrderFinancials((o.amount as number) || 0, payByOrder.get(String(o._id)) ?? []);
      return {
        id: String(o._id),
        orderNumber: o.orderNumber || String(o._id).slice(-6).toUpperCase(),
        client: resolveClientName(nameMap, o.clientId),
        title: (o.title as string) || (o.service as string),
        service: o.service,
        amount: o.amount,
        currency: o.currency || "USD",
        paidAmount: fin.netReceived,
        remainingAmount: fin.remaining,
        status: statusLabels[(o.status as string) || "pending"] || o.status,
        paymentStatus: fin.paymentStatus,
        orderDate: o.orderDate ?? o.createdAt,
      };
    });

    const logClientIds = [
      ...new Set(
        (logs as Array<{ clientId?: unknown }>).map((l) => l.clientId?.toString()).filter(Boolean)
      ),
    ] as string[];
    const logUsers = await User.find({ _id: { $in: logClientIds } }).select("name").lean();
    const userMap = new Map(
      (logUsers as Array<{ _id: unknown; name: string }>).map((u) => [String(u._id), u.name])
    );
    const recentActivity = (logs as Array<Record<string, unknown>>).map((l) => ({
      id: String(l._id),
      actor: (l.actorName as string) || (l.clientId ? userMap.get(String(l.clientId)) : "") || "System",
      action: l.action as string,
      target: (l.description as string) || "",
      type: (l.type as string) || "",
      time: formatRelativeTime(l.createdAt as Date),
    }));

    upcoming.sort((a, b) => new Date(a.dueDate as string).getTime() - new Date(b.dueDate as string).getTime());

    return NextResponse.json({
      ok: true,
      generatedAt: now.toISOString(),
      primaryCurrency,
      kpis,
      financial: {
        byCurrency,
        primaryCurrency,
        revenueThisMonth,
        revenueLastMonth,
        averageOrderValue:
          byCurrency[primaryCurrency] && byCurrency[primaryCurrency].eligibleOrders > 0
            ? round2(byCurrency[primaryCurrency].orderValue / byCurrency[primaryCurrency].eligibleOrders)
            : 0,
      },
      charts: {
        monthlyPayments: months.map((m) => ({ label: m.label, value: monthlyPayments.get(m.key) ?? 0 })),
        ordersByStatus,
        ordersPerMonth: months.map((m) => ({ label: m.label, value: ordersPerMonth.get(m.key) ?? 0 })),
        topServices,
        financialOverview: months.map((m) => ({
          label: m.label,
          orderValue: financialOverview.get(m.key)?.orderValue ?? 0,
          paymentsReceived: financialOverview.get(m.key)?.paymentsReceived ?? 0,
        })),
      },
      upcomingDeliveries: upcoming.slice(0, 10),
      recentOrders,
      recentActivity,
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}