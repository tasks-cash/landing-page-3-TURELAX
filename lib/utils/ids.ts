import { Invoice } from "@/lib/models/Invoice";

export async function generateInvoiceNumber(): Promise<string> {
  const year = new Date().getFullYear();
  const prefix = `INV-${year}-`;
  const latest = await Invoice.findOne({ invoiceNumber: new RegExp(`^${prefix}`) })
    .sort({ invoiceNumber: -1 })
    .select("invoiceNumber")
    .lean();

  let seq = 1;
  if (latest?.invoiceNumber) {
    const parts = latest.invoiceNumber.split("-");
    const lastSeq = parseInt(parts[parts.length - 1], 10);
    if (!Number.isNaN(lastSeq)) seq = lastSeq + 1;
  }

  return `${prefix}${String(seq).padStart(4, "0")}`;
}

export function getClientConversationId(clientId: string): string {
  return `${clientId}-support`;
}
