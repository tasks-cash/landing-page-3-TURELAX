import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db/mongodb";
import { Invoice } from "@/lib/models/Invoice";
import { User } from "@/lib/models/User";
import { requireClientSession } from "@/lib/auth/require-client";
import { handleApiError, notFound, serviceUnavailable } from "@/lib/api/errors";
import { serializeInvoice } from "@/lib/serializers/client";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_req: Request, context: RouteContext) {
  let session;
  try {
    session = await requireClientSession();
  } catch (error) {
    return handleApiError(error);
  }

  const { id } = await context.params;

  try {
    await connectDB();
  } catch {
    return serviceUnavailable();
  }

  try {
    const invoice = mongoose.isValidObjectId(id)
      ? await Invoice.findOne({ _id: id, clientId: session.sub })
      : await Invoice.findOne({ invoiceNumber: id, clientId: session.sub });

    if (!invoice) return notFound("Invoice not found");

    const user = await User.findById(session.sub).select("name");
    return NextResponse.json({
      ok: true,
      invoice: serializeInvoice(invoice, user?.name),
    });
  } catch (error) {
    return handleApiError(error);
  }
}
