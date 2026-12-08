import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Payment } from "@/lib/models/Payment";
import { requireClientSession } from "@/lib/auth/require-client";
import { parseJsonBody, isNonEmptyString } from "@/lib/api/validate";
import { badRequest, handleApiError, serviceUnavailable } from "@/lib/api/errors";
import { createNotification } from "@/lib/services/notifications";
import { serializePayment } from "@/lib/serializers/client";
import { User } from "@/lib/models/User";

const VALID_METHODS = ["payoneer", "stripe", "bank_transfer", "custom"] as const;

export async function POST(req: Request) {
  let session;
  try {
    session = await requireClientSession();
  } catch (error) {
    return handleApiError(error);
  }

  const body = await parseJsonBody<Record<string, unknown>>(req);
  if (!body) return badRequest("Invalid request body");

  const method = isNonEmptyString(body.method) ? body.method : null;
  const amount = typeof body.amount === "number" ? body.amount : parseFloat(String(body.amount || "0"));
  const txRef = isNonEmptyString(body.txRef) ? body.txRef.trim() : isNonEmptyString(body.transactionReference) ? body.transactionReference.trim() : "";

  if (!method || !VALID_METHODS.includes(method as (typeof VALID_METHODS)[number])) {
    return badRequest("Valid payment method is required");
  }
  if (!amount || amount <= 0) return badRequest("Valid amount is required");
  if (!txRef) return badRequest("Transaction reference is required");

  try {
    await connectDB();
  } catch {
    return serviceUnavailable();
  }

  try {
    const user = await User.findById(session.sub).select("name");
    const payment = await Payment.create({
      clientId: session.sub,
      invoiceId: isNonEmptyString(body.invoiceId) ? body.invoiceId : undefined,
      method,
      amount,
      status: "pending",
      txRef,
      transactionReference: txRef,
      notes: isNonEmptyString(body.notes) ? body.notes.trim() : "",
    });

    await createNotification(
      session.sub,
      "payment",
      "Payment confirmation submitted",
      `Your ${method.replace("_", " ")} payment of $${amount} is pending review.`,
      payment._id.toString()
    );

    return NextResponse.json({
      ok: true,
      payment: serializePayment(payment, user?.name),
    });
  } catch (error) {
    return handleApiError(error);
  }
}
