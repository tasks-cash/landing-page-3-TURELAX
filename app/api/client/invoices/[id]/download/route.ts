import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db/mongodb";
import { Invoice } from "@/lib/models/Invoice";
import { User } from "@/lib/models/User";
import { requireClientSession } from "@/lib/auth/require-client";
import { handleApiError, notFound, serviceUnavailable } from "@/lib/api/errors";
import { formatCurrency, formatDate } from "@/lib/utils/format";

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

    const user = await User.findById(session.sub).select("name email company");

    const pdfContent = `
INVOICE ${invoice.invoiceNumber}
----------------------------------------
Bill To: ${user?.name || "Client"}
Email: ${user?.email || ""}
Company: ${user?.company || ""}

Date: ${formatDate(invoice.date)}
Due Date: ${invoice.dueDate ? formatDate(invoice.dueDate) : "N/A"}
Status: ${invoice.status.toUpperCase()}

Items:
${(invoice.items || [])
  .map(
    (item: { description: string; qty: number; price: number }) =>
      `- ${item.description} x${item.qty} @ ${formatCurrency(item.price)} = ${formatCurrency(item.qty * item.price)}`
  )
  .join("\n")}

TOTAL: ${formatCurrency(invoice.amount)}
----------------------------------------
This is a placeholder PDF. Integrate a PDF library for production use.
`.trim();

    return new NextResponse(pdfContent, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${invoice.invoiceNumber}.pdf"`,
        "X-Invoice-Placeholder": "true",
      },
    });
  } catch (error) {
    return handleApiError(error);
  }
}
