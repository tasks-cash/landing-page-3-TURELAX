import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Payment } from "@/lib/models/Payment";
import { Order } from "@/lib/models/Order";
import { User } from "@/lib/models/User";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { parseJsonBody, isNonEmptyString } from "@/lib/api/validate";
import { badRequest, serverError } from "@/lib/api/errors";
import { serializePayment } from "@/lib/serializers/client";
import { buildClientNameMap, resolveClientName } from "@/lib/admin/helpers";
import { syncOrderPaymentStatus, computeOrderFinancials, round2 } from "@/lib/admin/finance";
import { parseDateTimeInput, composeDateTime } from "@/lib/admin/datetime";
import { logAdminActivity } from "@/lib/admin/activity";

export const PAYMENT_METHODS = ["bank_transfer", "cash", "paypal", "card", "payoneer", "stripe", "custom", "other"];

export async function GET(req: NextRequest) {
  try {
    requireAdminFromRequest(req);
    await connectDB();

    const q = req.nextUrl.searchParams.get("q")?.trim().toLowerCase() || "";
    const status = req.nextUrl.searchParams.get("status")?.trim() || "";

    const filter: Record<string, unknown> = {};
    if (status && status !== "All") filter.status = status.toLowerCase();

    const payments = await Payment.find(filter).sort({ date: -1, createdAt: -1 }).limit(300).lean();
    const nameMap = await buildClientNameMap(payments.map((p) => p.clientId));
    const orderIds = payments.map((p) => p.orderId).filter(Boolean);
    const orders = await Order.find({ _id: { $in: orderIds } }).select("orderNumber title service").lean();
    const orderMap = new Map(orders.map((o) => [String(o._id), o]));

    let rows = (payments as Array<Record<string, unknown>>).map((p) => {
      const order = p.orderId ? orderMap.get(String(p.orderId)) : null;
      const label = order ? (order.orderNumber as string) || (order.title as string) : "";
      return serializePayment(p, resolveClientName(nameMap, p.clientId), label);
    });

    if (q) {
      rows = rows.filter(
        (r) =>
          r.client.toLowerCase().includes(q) ||
          (r.txRef || "").toLowerCase().includes(q) ||
          (r.order || "").toLowerCase().includes(q) ||
          (r.invoiceId || "").toLowerCase().includes(q)
      );
    }

    return NextResponse.json({ ok: true, payments: rows });
  } catch (error) {
    return authErrorResponse(error);
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = requireAdminFromRequest(req);
    await connectDB();
    const body = await parseJsonBody<Record<string, unknown>>(req);
    if (!body) return badRequest("Invalid request body");

    // Every payment is accountable to an existing order.
    const orderId = isNonEmptyString(body.orderId) ? body.orderId.trim() : null;
    if (!orderId) return badRequest("Please select the order this payment belongs to");
    if (!/^[a-fA-F0-9]{24}$/.test(orderId)) return badRequest("Invalid order reference");
    const order = await Order.findById(orderId);
    if (!order) return badRequest("Selected order does not exist");

    const clientId = order.clientId.toString();
    const amount = Number(body.amount);
    if (!Number.isFinite(amount) || amount <= 0) return badRequest("A valid payment amount is required");
    if (amount > 1_000_000_000) return badRequest("Payment amount is out of acceptable range");

    const kind = body.kind === "refund" ? "refund" : "payment";
    // Accept both slug ("bank_transfer") and label ("Bank Transfer") method values.
    const rawMethod = isNonEmptyString(body.method) ? body.method.trim().toLowerCase() : "";
    const method = rawMethod.replace(/[\s-]+/g, "_");
    if (!PAYMENT_METHODS.includes(method)) return badRequest("Invalid payment method");

    // Duplicate submission prevention.
    const txRef = isNonEmptyString(body.txRef) ? body.txRef.trim() : "";
    const duplicate = await Payment.findOne({
      orderId: order._id,
      amount,
      method,
      kind,
      ...(txRef ? { txRef } : {}),
      createdAt: { $gte: new Date(Date.now() - 120_000) },
    });
    if (duplicate) {
      return NextResponse.json(
        {
          error: "Duplicate submission prevented: an identical payment was recorded moments ago.",
          duplicateOf: duplicate._id.toString(),
        },
        { status: 409 }
      );
    }

    // Payment date/time — defaults to now, fully editable afterwards.
    // Accept paymentDate/paymentTime (modal) as well as date/time aliases;
    // compose first so the separate time field is preserved exactly.
    const dateInput = ((body.paymentDate as string) || (body.date as string) || "").trim();
    const timeInput = ((body.paymentTime as string) || (body.time as string) || "").trim();
    const date =
      composeDateTime(dateInput, timeInput) ||
      parseDateTimeInput(dateInput) ||
      new Date();

    // Refunds must not exceed payments actually received.
    const before = await Payment.find({ orderId: order._id }).select("amount status kind").lean();
    const finBefore = computeOrderFinancials(
      order.amount ?? 0,
      before as Array<{ amount: number; status?: string; kind?: string }>
    );
    if (kind === "refund" && amount > Math.max(finBefore.totalPayments, finBefore.netReceived)) {
      return badRequest("Refund amount exceeds the payments received for this order");
    }

    const payment = await Payment.create({
      clientId,
      orderId: order._id,
      invoiceId: isNonEmptyString(body.invoiceId) ? body.invoiceId : undefined,
      kind,
      method,
      amount: round2(amount),
      currency: isNonEmptyString(body.currency) ? body.currency.toUpperCase() : order.currency || "USD",
      status: body.status === "pending" ? "pending" : "completed",
      date,
      txRef: txRef || undefined,
      transactionReference: txRef || undefined,
      notes: isNonEmptyString(body.notes) ? body.notes : "",
    });

    // Balance & payment status recomputed from persisted records only.
    const fin = await syncOrderPaymentStatus(order);
    const client = await User.findById(clientId).select("name");

    await logAdminActivity({
      type: "payment",
      action: kind === "refund" ? "Refund recorded" : "Payment received",
      description: `${round2(amount)} ${payment.currency} — ${order.orderNumber || order.title || order.service}`,
      clientId,
      actorName: session.name,
      entityType: "payment",
      entityId: payment._id.toString(),
      metadata: { orderId: order._id.toString(), method, amount: round2(amount), remaining: fin.remaining },
    });

    return NextResponse.json(
      {
        ok: true,
        payment: serializePayment(payment, client?.name, order.orderNumber),
        orderFinancials: {
          paidAmount: fin.netReceived,
          remainingAmount: fin.remaining,
          paymentStatus: fin.paymentStatus,
          totalPayments: fin.totalPayments,
          totalRefunds: fin.totalRefunds,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[admin/payments POST]", error);
    return serverError();
  }
}
