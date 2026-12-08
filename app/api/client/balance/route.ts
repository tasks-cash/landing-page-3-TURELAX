import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Wallet, BalanceTransaction } from "@/lib/models/Wallet";
import { requireClientSession } from "@/lib/auth/require-client";
import { handleApiError, serviceUnavailable } from "@/lib/api/errors";
import { formatCurrency, formatDate } from "@/lib/utils/format";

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
    let wallet = await Wallet.findOne({ clientId: session.sub });
    if (!wallet) {
      wallet = await Wallet.create({ clientId: session.sub, balance: 0, currency: "USD" });
    }

    const transactions = await BalanceTransaction.find({ clientId: session.sub })
      .sort({ createdAt: -1 })
      .limit(50);

    return NextResponse.json({
      ok: true,
      balance: {
        amount: wallet.balance,
        currency: wallet.currency,
        formatted: formatCurrency(wallet.balance, wallet.currency),
      },
      transactions: transactions.map((t) => ({
        id: t._id.toString(),
        type: t.type,
        amount: t.amount,
        method: t.method,
        status: t.status,
        txRef: t.txRef || "",
        notes: t.notes || "",
        date: formatDate(t.createdAt),
        balanceAfter: t.balanceAfter,
      })),
    });
  } catch (error) {
    return handleApiError(error);
  }
}
