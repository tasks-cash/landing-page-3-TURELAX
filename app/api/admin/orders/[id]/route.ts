import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db/mongodb";
import { Order } from "@/lib/models/Order";
import { Invoice } from "@/lib/models/Invoice";
import { User } from "@/lib/models/User";
import { Payment } from "@/lib/models/Payment";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { parseJsonBody, isNonEmptyString } from "@/lib/api/validate";
import { badRequest, notFound } from "@/lib/api/errors";
import { serializeOrder, serializePayment } from "@/lib/serializers/client";
import {
  computeOrderFinancials,
  syncOrderPaymentStatus,
} from "@/lib/admin/finance";
import { parseDateTimeInput, composeDateTime, formatDateTime, isValidDate } from "@/lib/admin/datetime";
import { logAdminActivity } from "@/lib/admin/activity";
import {
  ORDER_STATUSES,
  ORDER_PRIORITIES,
  DESIGN_SERVICE_CATEGORIES,
} from "../route";

type RouteContext = { params: Promise<{ id: string }> };

async function findOrder(id: string) {
  if (mongoose.isValidObjectId(id)) {
    return Order.findById(id);
  }
  const orders = await Order.find();
  return orders.find((o) => o._id.toString().slice(-6).toUpperCase() === id.toUpperCase()) || null;
}

export async function GET(req: NextRequest, context: RouteContext) {
  try {
    requireAdminFromRequest(req);
    await connectDB();
    const { id } = await context.params;
    const order = await findOrder(id);
    if (!order) return notFound("Order not found");
    const [client, payments] = await Promise.all([
      User.findById(order.clientId).select("name"),
      Payment.find({ orderId: order._id }).sort({ date: -1 }).lean(),
    ]);
    const rows = (payments as Array<{ amount: number; status?: string; kind?: string }>) ?? [];
    const fin = computeOrderFinancials(order.amount ?? 0, rows);
    return NextResponse.json({
      ok: true,
      order: serializeOrder(order, client?.name, fin),
      payments: (payments as Array<Record<string, unknown>>).map((p) =>
        serializePayment(p, client?.name, order.orderNumber)
      ),
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}

export async function PATCH(req: NextRequest, context: RouteContext) {
  try {
    const session = requireAdminFromRequest(req);
    await connectDB();
    const { id } = await context.params;
    const body = await parseJsonBody<Record<string, unknown>>(req);
    if (!body) return badRequest("Invalid request body");

    const order = await findOrder(id);
    if (!order) return notFound("Order not found");
    const changes: string[] = [];
    const notes: string[] = [];

    if (isNonEmptyString(body.clientId) && body.clientId !== String(order.clientId)) {
      const customer = await User.findOne({ _id: body.clientId, role: "client" });
      if (!customer) return badRequest("Selected customer does not exist");
      order.clientId = customer._id;
      changes.push("customer");
    }

    if (typeof body.title === "string") {
      if (body.title.trim() && body.title.trim() !== order.title) changes.push("title");
      order.title = body.title.trim();
    }
    if (typeof body.service === "string" && body.service.trim()) {
      if (!DESIGN_SERVICE_CATEGORIES.includes(body.service.trim())) return badRequest("Unknown design service category");
      if (body.service.trim() !== order.service) changes.push("service");
      order.service = body.service.trim();
    }
    if (typeof body.description === "string") {
      if (body.description !== order.description) changes.push("description");
      order.description = body.description;
    }
    if (typeof body.adminNotes === "string") order.adminNotes = body.adminNotes;
    if (typeof body.customerNotes === "string") {
      if (body.customerNotes !== order.customerNotes) changes.push("customer notes");
      order.customerNotes = body.customerNotes;
    }
    if (typeof body.pkg === "string" && body.pkg.trim()) order.pkg = body.pkg.trim();

    // Price change never rewrites payment history — balances recompute below.
    if (body.amount !== undefined) {
      const amount = Number(body.amount);
      if (!Number.isFinite(amount) || amount < 0) return badRequest("A valid order price is required");
      if (amount > 1_000_000_000) return badRequest("Order price is out of acceptable range");
      if (amount !== order.amount) {
        changes.push("price");
        order.amount = amount;
      }
    }
    if (typeof body.currency === "string" && body.currency.trim()) {
      order.currency = body.currency.trim().toUpperCase();
      changes.push("currency");
    }

    if (typeof body.status === "string" && body.status.trim()) {
      const status = body.status.toLowerCase().replace(/ /g, "_");
      if (!ORDER_STATUSES.includes(status)) return badRequest("Invalid order status");
      if (status !== order.status) {
        changes.push("status");
        notes.push(`status → ${status.replace(/_/g, " ")}`);
        order.status = status;
        if ((status === "delivered" || status === "completed") && !order.deliveredAt) order.deliveredAt = new Date();
      }
    }
    if (typeof body.deliveryStatus === "string") order.deliveryStatus = body.deliveryStatus.toLowerCase();
    if (typeof body.priority === "string" && body.priority.trim()) {
      const priority = body.priority.toLowerCase();
      if (!ORDER_PRIORITIES.includes(priority)) return badRequest("Invalid priority");
      if (priority !== order.priority) changes.push("priority");
      order.priority = priority;
    }

    // Business creation date/time: editable after creation; audit createdAt/updatedAt untouched.
    if (body.orderDate !== undefined || body.orderTime !== undefined) {
      const next =
        composeDateTime(body.orderDate as string, body.orderTime as string) ||
        parseDateTimeInput(body.orderDate as string);
      if (typeof body.orderDate === "string" && body.orderDate.trim() && !next) {
        return badRequest("Invalid order creation date");
      }
      if (next && next.getTime() !== new Date(order.orderDate ?? order.createdAt).getTime()) {
        order.orderDate = next;
        changes.push("creation date/time");
        notes.push(`creation → ${formatDateTime(next)}`);
      }
    }

    // Delivery deadline: editable after creation.
    if (body.dueDate !== undefined || body.dueTime !== undefined) {
      const next =
        composeDateTime(body.dueDate as string, body.dueTime as string) ||
        parseDateTimeInput(body.dueDate as string) ||
        null;
      if (typeof body.dueDate === "string" && body.dueDate.trim() && !next) {
        return badRequest("Invalid delivery date");
      }
      const current = order.dueDate ? new Date(order.dueDate).getTime() : null;
      if ((next?.getTime() ?? null) !== current) {
        order.dueDate = next ?? undefined;
        changes.push("delivery date/time");
        notes.push(`delivery → ${next ? formatDateTime(next) : "not set"}`);
      }
    }

    if (body.deliveredAt !== undefined) {
      if (body.deliveredAt === null || body.deliveredAt === "") {
        order.deliveredAt = undefined;
      } else {
        const next =
          parseDateTimeInput(body.deliveredAt as string) ||
          (isValidDate(body.deliveredAt) ? new Date(body.deliveredAt as string) : null);
        if (!next) return badRequest("Invalid actual delivery date");
        order.deliveredAt = next;
        changes.push("actual delivery");
      }
    }

    await order.save();

    // Keep the linked primary invoice consistent with price/currency changes.
    // Draft invoices follow the order; finalized/paid ones are never silently
    // rewritten — a clear warning is returned instead.
    let invoiceWarning: string | undefined;
    if (changes.includes("price") || changes.includes("currency")) {
      const invoice = await Invoice.findOne({ orderId: order._id });
      if (invoice) {
        const draft = invoice.status === "pending" || invoice.status === "unpaid";
        if (draft) {
          invoice.amount = order.amount;
          invoice.currency = order.currency;
          if (Array.isArray(invoice.items) && invoice.items.length === 1) {
            invoice.items[0].price = order.amount;
          }
          await invoice.save();
          changes.push("invoice synced");
        } else {
          invoiceWarning = `Invoice ${invoice.invoiceNumber} is ${invoice.status} — its amount was not changed. Please adjust it manually.`;
        }
      }
    }
    const fin = await syncOrderPaymentStatus(order);

    if (changes.length > 0) {
      await logAdminActivity({
        type: "order",
        action: notes.some((n) => n.startsWith("status")) ? "Order status changed" : "Order updated",
        description: `${order.orderNumber || order.title || order.service}: ${changes.join(", ")}`,
        clientId: String(order.clientId),
        actorName: session.name,
        entityType: "order",
        entityId: order._id.toString(),
        metadata: { changes, notes },
      });
    }

    const [client, payments] = await Promise.all([
      User.findById(order.clientId).select("name"),
      Payment.find({ orderId: order._id }).sort({ date: -1 }).lean(),
    ]);
    return NextResponse.json({
      ok: true,
      invoiceWarning,

      order: serializeOrder(order, client?.name, fin),
      payments: (payments as Array<Record<string, unknown>>).map((p) =>
        serializePayment(p, client?.name, order.orderNumber)
      ),
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}
