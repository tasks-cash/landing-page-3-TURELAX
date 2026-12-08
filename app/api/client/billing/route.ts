import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Invoice } from "@/lib/models/Invoice";
import { Payment } from "@/lib/models/Payment";
import { Wallet } from "@/lib/models/Wallet";
import { requireClientSession } from "@/lib/auth/require-client";
import { handleApiError, serviceUnavailable } from "@/lib/api/errors";
import { formatCurrency } from "@/lib/utils/format";

export async function GET() {
  let session;
  try { session = await requireClientSession(); } catch (e) { return handleApiError(e); }
  try { await connectDB(); } catch { return serviceUnavailable(); }
  try {
    const [invoices, payments, wallet] = await Promise.all([
      Invoice.find({ clientId: session.sub }),
      Payment.find({ clientId: session.sub }),
      Wallet.findOne({ clientId: session.sub }),
    ]);
    const totalInvoiced = invoices.reduce((s, i) => s + i.amount, 0);
    const totalPaid = payments.filter((p) => p.status === "completed").reduce((s, p) => s + p.amount, 0);
    const outstanding = invoices.filter((i) => ["unpaid", "pending", "overdue"].includes(i.status)).reduce((s, i) => s + i.amount, 0);
    return NextResponse.json({
      ok: true,
      billing: {
        balance: wallet?.balance ?? 0,
        balanceFormatted: formatCurrency(wallet?.balance ?? 0),
        totalInvoiced,
        totalInvoicedFormatted: formatCurrency(totalInvoiced),
        totalPaid,
        totalPaidFormatted: formatCurrency(totalPaid),
        outstanding,
        outstandingFormatted: formatCurrency(outstanding),
        invoiceCount: invoices.length,
        paymentCount: payments.length,
      },
    });
  } catch (e) { return handleApiError(e); }
}
