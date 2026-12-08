import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db/mongodb";
import { Payment } from "@/lib/models/Payment";
import { User } from "@/lib/models/User";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { parseJsonBody } from "@/lib/api/validate";
import { badRequest, notFound } from "@/lib/api/errors";
import { composeDateTime, parseDateTimeInput } from "@/lib/admin/datetime";
import { serializePayment } from "@/lib/serializers/client";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(req: NextRequest, context: RouteContext) {
  try {
    requireAdminFromRequest(req);
    await connectDB();
    const { id } = await context.params;
    const body = await parseJsonBody<Record<string, unknown>>(req);
    if (!body) return badRequest("Invalid request body");

    let payment = mongoose.isValidObjectId(id) ? await Payment.findById(id) : null;
    if (!payment) {
      const all = await Payment.find();
      payment =
        all.find((p) => p._id.toString().slice(-6).toUpperCase() === id.toUpperCase()) || null;
    }
    if (!payment) return notFound("Payment not found");

    if (typeof body.status === "string") payment.status = body.status.toLowerCase();
    if (typeof body.txRef === "string") payment.txRef = body.txRef;
    if (typeof body.notes === "string") payment.notes = body.notes;

    // Payment date/time is a business date — editable for corrections, audit
    // timestamps (createdAt/updatedAt) are never touched.
    if (body.paymentDate !== undefined || body.paymentTime !== undefined || body.date !== undefined || body.time !== undefined) {
      const dateInput = ((body.paymentDate as string) || (body.date as string) || "").trim();
      const timeInput = ((body.paymentTime as string) || (body.time as string) || "").trim();
      const next = composeDateTime(dateInput, timeInput) || parseDateTimeInput(dateInput);
      if (dateInput && !next) return badRequest("Invalid payment date");
      if (next) payment.date = next;
    }

    await payment.save();
    const client = await User.findById(payment.clientId).select("name");
    return NextResponse.json({
      ok: true,
      payment: serializePayment(payment, client?.name),
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}
