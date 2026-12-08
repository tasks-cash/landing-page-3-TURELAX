import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Invoice } from "@/lib/models/Invoice";
import { User } from "@/lib/models/User";
import { requireClientSession } from "@/lib/auth/require-client";
import { handleApiError, serviceUnavailable } from "@/lib/api/errors";
import { serializeInvoice } from "@/lib/serializers/client";

export async function GET() {
  let session;
  try {
    session = await requireClientSession();
  } catch (error) {
    return handleApiError(error);
  }

  try {
    await connectDB();
  } catch {
    return serviceUnavailable();
  }

  try {
    const user = await User.findById(session.sub).select("name");
    const invoices = await Invoice.find({ clientId: session.sub }).sort({ createdAt: -1 });
    return NextResponse.json({
      ok: true,
      invoices: invoices.map((i) => serializeInvoice(i, user?.name)),
    });
  } catch (error) {
    return handleApiError(error);
  }
}
