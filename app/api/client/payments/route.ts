import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Payment } from "@/lib/models/Payment";
import { User } from "@/lib/models/User";
import { requireClientSession } from "@/lib/auth/require-client";
import { handleApiError, serviceUnavailable } from "@/lib/api/errors";
import { serializePayment } from "@/lib/serializers/client";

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
    const payments = await Payment.find({ clientId: session.sub }).sort({ createdAt: -1 });
    return NextResponse.json({
      ok: true,
      payments: payments.map((p) => serializePayment(p, user?.name)),
    });
  } catch (error) {
    return handleApiError(error);
  }
}
