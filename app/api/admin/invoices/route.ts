import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db/mongodb";
import { Invoice } from "@/lib/models/Invoice";
import { User } from "@/lib/models/User";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { parseJsonBody, isNonEmptyString } from "@/lib/api/validate";
import { badRequest, notFound } from "@/lib/api/errors";
import { serializeInvoice } from "@/lib/serializers/client";
import { createNotification } from "@/lib/services/notifications";
import { buildClientNameMap, resolveClientName } from "@/lib/admin/helpers";
import { generateInvoiceNumber } from "@/lib/utils/ids";
import { ensureInvoiceForOrder } from "@/lib/admin/invoices";
import { Order } from "@/lib/models/Order";

export async function GET(req: NextRequest) {
  try {
    requireAdminFromRequest(req);
    await connectDB();

    const orderId = req.nextUrl.searchParams.get("orderId");
    const filter: Record<string, unknown> = {};
    if (orderId && mongoose.isValidObjectId(orderId)) filter.orderId = orderId;

    const invoices = await Invoice.find(filter).sort({ createdAt: -1 }).limit(200);
    const nameMap = await buildClientNameMap(invoices.map((i) => i.clientId));
    const orders = await Order.find({ _id: { $in: invoices.map((i) => i.orderId).filter(Boolean) } })
      .select("orderNumber")
      .lean();
    const orderMap = new Map(orders.map((o) => [String(o._id), o.orderNumber]));

    return NextResponse.json({
      ok: true,
      invoices: invoices.map((i) =>
        serializeInvoice(i, resolveClientName(nameMap, i.clientId), orderMap.get(String(i.orderId)) || "")
      ),
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}

export async function POST(req: NextRequest) {
  try {
    requireAdminFromRequest(req);
    await connectDB();

    const body = await parseJsonBody<Record<string, unknown>>(req);
    if (!body) return badRequest("Invalid request body");

    // Linked-order flow: ensure the order's ONE primary invoice exists.
    // Reuses the existing invoice — never duplicates, never overwrites.
    if (isNonEmptyString(body.orderId)) {
      if (!mongoose.isValidObjectId(body.orderId)) return badRequest("Invalid order reference");
      const order = await Order.findById(body.orderId);
      if (!order) return notFound("Order not found");

      const { invoice, created } = await ensureInvoiceForOrder(order, {
        notify: async (invoiceNumber, invAmount) =>
          createNotification(
            String(order.clientId),
            "invoice",
            "New invoice issued",
            `${invoiceNumber} for $${invAmount.toLocaleString()} is ready.`,
            String(order._id)
          ),
      });
      const client = await User.findById(order.clientId).select("name");
      return NextResponse.json({
        ok: true,
        created,
        invoice: serializeInvoice(invoice, client?.name, order.orderNumber),
      });
    }

    const clientId = isNonEmptyString(body.clientId) ? body.clientId : null;
    const amount = typeof body.amount === "number" ? body.amount : null;
    if (!clientId || !mongoose.isValidObjectId(clientId)) return badRequest("Valid clientId is required");
    if (amount === null || amount <= 0) return badRequest("Valid amount is required");

    const client = await User.findOne({ _id: clientId, role: "client" });
    if (!client) return badRequest("Client not found");

    const invoiceNumber = await generateInvoiceNumber();

    const invoice = await Invoice.create({
      clientId,
      invoiceNumber,
      service: isNonEmptyString(body.service) ? body.service : "Professional Services",
      amount,
      dueDate: body.dueDate ? new Date(String(body.dueDate)) : undefined,
      status: "pending",
      items: Array.isArray(body.items)
        ? body.items
        : [{ description: isNonEmptyString(body.service) ? body.service : "Services", qty: 1, price: amount }],
    });

    await createNotification(
      clientId,
      "invoice",
      "New invoice issued",
      `${invoiceNumber} for $${amount.toLocaleString()} is ready.`,
      invoice._id.toString()
    );

    return NextResponse.json({
      ok: true,
      invoice: serializeInvoice(invoice, client.name),
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}
