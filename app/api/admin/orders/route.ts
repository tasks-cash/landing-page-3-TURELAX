import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Order } from "@/lib/models/Order";
import { User } from "@/lib/models/User";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { parseJsonBody, isNonEmptyString, validateEmail } from "@/lib/api/validate";
import { badRequest, serverError } from "@/lib/api/errors";
import { serializeOrder } from "@/lib/serializers/client";
import { buildClientNameMap, resolveClientName } from "@/lib/admin/helpers";
import {
  computeOrderFinancials,
  loadPaymentsByOrder,
  generateOrderNumber,
  syncOrderPaymentStatus,
} from "@/lib/admin/finance";
import { ensureInvoiceForOrder } from "@/lib/admin/invoices";
import { createNotification } from "@/lib/services/notifications";
import { composeDateTime, parseDateTimeInput, isValidDate } from "@/lib/admin/datetime";
import { logAdminActivity } from "@/lib/admin/activity";

export const ORDER_STATUSES = [
  "pending",
  "accepted",
  "in_progress",
  "review",
  "revision_requested",
  "delivered",
  "completed",
  "cancelled",
];

export const ORDER_PRIORITIES = ["low", "normal", "high", "urgent"];

/** Design-only service categories (SANA Digital is a design agency). */
export const DESIGN_SERVICE_CATEGORIES = [
  "Logo Design",
  "Brand Identity",
  "Graphic Design",
  "Social Media Design",
  "Advertising Design",
  "Packaging Design",
  "Print Design",
  "UI/UX Design",
  "Presentation Design",
  "Digital Illustration",
  "Photo Editing",
  "Other Design Services",
];

function mapStatusFilter(status: string): string {
  const norm = status.toLowerCase().replace(/ /g, "_");
  if (norm === "in progress") return "in_progress";
  if (norm === "under review") return "review";
  if (norm === "revision requested") return "revision_requested";
  return norm;
}

export async function GET(req: NextRequest) {
  try {
    requireAdminFromRequest(req);
    await connectDB();

    const q = req.nextUrl.searchParams.get("q")?.trim().toLowerCase() || "";
    const status = req.nextUrl.searchParams.get("status")?.trim() || "";
    const from = req.nextUrl.searchParams.get("from");
    const to = req.nextUrl.searchParams.get("to");

    const filter: Record<string, unknown> = {};
    if (status && status !== "All") filter.status = mapStatusFilter(status);
    if ((from && isValidDate(from)) || (to && isValidDate(to))) {
      const range: Record<string, Date> = {};
      if (from && isValidDate(from)) range.$gte = new Date(from);
      if (to && isValidDate(to)) {
        const end = new Date(to);
        end.setUTCHours(23, 59, 59, 999);
        range.$lte = end;
      }
      filter.orderDate = range;
    }

    const orders = await Order.find(filter).sort({ orderDate: -1, createdAt: -1 }).limit(300).lean();
    const nameMap = await buildClientNameMap(orders.map((o) => o.clientId));
    const payByOrder = await loadPaymentsByOrder(orders.map((o) => o._id));

    let rows = orders.map((o) =>
      serializeOrder(
        o,
        resolveClientName(nameMap, o.clientId),
        computeOrderFinancials(o.amount ?? 0, payByOrder.get(String(o._id)) ?? [])
      )
    );

    if (q) {
      rows = rows.filter(
        (r) =>
          r.client.toLowerCase().includes(q) ||
          r.title.toLowerCase().includes(q) ||
          r.service.toLowerCase().includes(q) ||
          r.orderNumber.toLowerCase().includes(q) ||
          r.id.toLowerCase().includes(q)
      );
    }

    return NextResponse.json({ ok: true, orders: rows });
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

    // Customer must exist (created via customers module, or picked in the form).
    const clientId = isNonEmptyString(body.clientId) ? body.clientId.trim() : null;
    if (!clientId) return badRequest("Please select a customer for this order");
    if (!/^[a-fA-F0-9]{24}$/.test(clientId)) return badRequest("Invalid customer reference");
    const customer = await User.findOne({ _id: clientId, role: "client" });
    if (!customer) return badRequest("Selected customer does not exist");

    const service = isNonEmptyString(body.service) ? body.service.trim() : null;
    if (!service) return badRequest("Service category is required");
    if (!DESIGN_SERVICE_CATEGORIES.includes(service)) {
      return badRequest("Unknown design service category");
    }

    const amount = Number(body.amount);
    if (!Number.isFinite(amount) || amount < 0) return badRequest("A valid order price is required");
    if (amount > 1_000_000_000) return badRequest("Order price is out of acceptable range");

    // Business creation date/time — admin-chosen, defaults to now.
    // composeDateTime first so the separate time field is preserved exactly.
    const orderDate =
      composeDateTime(body.orderDate as string, body.orderTime as string) ||
      parseDateTimeInput(body.orderDate as string) ||
      new Date();

    // Delivery deadline — independent date + time.
    const dueDate =
      composeDateTime(body.dueDate as string, body.dueTime as string) ||
      parseDateTimeInput(body.dueDate as string) ||
      null;
    if (typeof body.dueDate === "string" && body.dueDate.trim() && !dueDate) {
      return badRequest("Invalid delivery date");
    }

    const status = isNonEmptyString(body.status) ? body.status.toLowerCase().replace(/ /g, "_") : "pending";
    if (!ORDER_STATUSES.includes(status)) return badRequest("Invalid order status");
    const priority = isNonEmptyString(body.priority) ? body.priority.toLowerCase() : "normal";
    if (!ORDER_PRIORITIES.includes(priority)) return badRequest("Invalid priority");

    let orderNumber = generateOrderNumber(orderDate);
    if (await Order.findOne({ orderNumber })) orderNumber = generateOrderNumber(new Date());

    const order = await Order.create({
      orderNumber,
      clientId,
      title: isNonEmptyString(body.title) ? body.title.trim() : service,
      service,
      description: isNonEmptyString(body.description) ? body.description : "",
      pkg: isNonEmptyString(body.pkg) ? body.pkg : "Standard",
      amount,
      currency: isNonEmptyString(body.currency) ? body.currency.toUpperCase() : "USD",
      priority,
      status,
      paymentStatus: "unpaid",
      orderDate,
      dueDate,
      customerNotes: isNonEmptyString(body.customerNotes) ? body.customerNotes : "",
      adminNotes: isNonEmptyString(body.adminNotes) ? body.adminNotes : "",
      requirements: Array.isArray(body.requirements) ? body.requirements.filter((r) => isNonEmptyString(r)) : [],
      files: Array.isArray(body.files) ? body.files.filter((f) => isNonEmptyString(f)) : [],
    });

    await syncOrderPaymentStatus(order);

    // Auto-create the order's ONE primary invoice (reused if already present).
    const { invoice } = await ensureInvoiceForOrder(order, {
      notify: async (invoiceNumber, invAmount) =>
        createNotification(
          clientId,
          "invoice",
          "New invoice issued",
          `${invoiceNumber} for $${invAmount.toLocaleString()} is ready.`,
          String(order._id)
        ),
    });

    await logAdminActivity({
      type: "order",
      action: "New order created",
      description: `${order.title || order.service} — ${customer.name} (${orderNumber})`,
      clientId,
      actorName: session.name,
      entityType: "order",
      entityId: order._id.toString(),
      metadata: { amount, service },
    });

    return NextResponse.json(
      { ok: true, order: serializeOrder(order, customer.name), invoiceId: invoice._id.toString() },
      { status: 201 }
    );
  } catch (error) {
    console.error("[admin/orders POST]", error);
    return serverError();
  }
}
