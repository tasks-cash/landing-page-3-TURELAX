import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Wallet, BalanceTransaction } from "@/lib/models/Wallet";
import { requireClientSession } from "@/lib/auth/require-client";
import { parseJsonBody, isNonEmptyString } from "@/lib/api/validate";
import { badRequest, handleApiError, serviceUnavailable } from "@/lib/api/errors";
import { createNotification } from "@/lib/services/notifications";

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
    let wallet = await Wallet.findOne({ clientId: session.sub });
    if (!wallet) {
      wallet = await Wallet.create({ clientId: session.sub, balance: 0, currency: "USD" });
    }

    const transaction = await BalanceTransaction.create({
      clientId: session.sub,
      type: "deposit",
      amount,
      method,
      status: "pending",
      txRef,
      notes: isNonEmptyString(body.notes) ? body.notes.trim() : "",
      balanceAfter: wallet.balance,
    });

    await createNotification(
      session.sub,
      "payment",
      "Deposit submitted",
      `Your ${method.replace("_", " ")} deposit of $${amount} is pending review.`,
      transaction._id.toString()
    );

    return NextResponse.json({
      ok: true,
      transaction: {
        id: transaction._id.toString(),
        amount,
        method,
        status: "pending",
        txRef,
      },
    });
  } catch (error) {
    return handleApiError(error);
  }
}
