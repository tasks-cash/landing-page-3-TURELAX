import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db/mongodb";
import { Invoice } from "@/lib/models/Invoice";
import { User } from "@/lib/models/User";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { parseJsonBody } from "@/lib/api/validate";
import { badRequest, notFound } from "@/lib/api/errors";
import { serializeInvoice } from "@/lib/serializers/client";

type RouteContext = { params: Promise<{ id: string }> };

async function findInvoice(id: string) {
  if (mongoose.isValidObjectId(id)) {
    return Invoice.findById(id);
  }
  return Invoice.findOne({ invoiceNumber: id.toUpperCase() });
}

export async function GET(req: NextRequest, context: RouteContext) {
  try {
    requireAdminFromRequest(req);
    await connectDB();
    const { id } = await context.params;
    const invoice = await findInvoice(id);
    if (!invoice) return notFound("Invoice not found");
    const client = await User.findById(invoice.clientId).select("name");
    return NextResponse.json({
      ok: true,
      invoice: serializeInvoice(invoice, client?.name),
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}

export async function PATCH(req: NextRequest, context: RouteContext) {
  try {
    requireAdminFromRequest(req);
    await connectDB();
    const { id } = await context.params;
    const body = await parseJsonBody<Record<string, unknown>>(req);
    if (!body) return badRequest("Invalid request body");

    const invoice = await findInvoice(id);
    if (!invoice) return notFound("Invoice not found");

    if (typeof body.status === "string") invoice.status = body.status.toLowerCase();
    if (typeof body.amount === "number") invoice.amount = body.amount;
    if (typeof body.service === "string") invoice.service = body.service;
    if (typeof body.dueDate === "string") invoice.dueDate = new Date(body.dueDate);
    if (Array.isArray(body.items)) invoice.items = body.items;

    await invoice.save();
    const client = await User.findById(invoice.clientId).select("name");
    return NextResponse.json({
      ok: true,
      invoice: serializeInvoice(invoice, client?.name),
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}
