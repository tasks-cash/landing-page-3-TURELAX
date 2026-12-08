import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Quote } from "@/lib/models/Quote";
import { requireClientSession } from "@/lib/auth/require-client";
import { parseJsonBody, isNonEmptyString } from "@/lib/api/validate";
import { badRequest, handleApiError, serviceUnavailable } from "@/lib/api/errors";
import { formatDate, shortId, toTitleCase } from "@/lib/utils/format";

function serializeQuote(q: Record<string, unknown>) {
  return {
    id: q.quoteNumber,
    _id: String(q._id),
    title: q.title,
    quoteNumber: q.quoteNumber,
    description: q.description || "",
    amount: q.amount,
    status: toTitleCase(String(q.status)),
    validUntil: q.validUntil ? formatDate(q.validUntil as Date) : "",
    items: q.items || [],
    date: formatDate(q.createdAt as Date),
  };
}

export async function GET() {
  let session;
  try { session = await requireClientSession(); } catch (e) { return handleApiError(e); }
  try { await connectDB(); } catch { return serviceUnavailable(); }
  try {
    const items = await Quote.find({ clientId: session.sub }).sort({ createdAt: -1 });
    return NextResponse.json({ ok: true, quotes: items.map((q) => serializeQuote(q.toObject())) });
  } catch (e) { return handleApiError(e); }
}

export async function POST(req: Request) {
  let session;
  try { session = await requireClientSession(); } catch (e) { return handleApiError(e); }
  const body = await parseJsonBody<Record<string, unknown>>(req);
  if (!body) return badRequest("Invalid request");
  const title = isNonEmptyString(body.title) ? body.title.trim() : null;
  if (!title) return badRequest("Title is required");
  try { await connectDB(); } catch { return serviceUnavailable(); }
  try {
    const count = await Quote.countDocuments();
    const quote = await Quote.create({
      clientId: session.sub,
      quoteNumber: `QT-${new Date().getFullYear()}-${String(count + 1).padStart(4, "0")}`,
      title,
      description: isNonEmptyString(body.description) ? body.description : "",
      amount: typeof body.amount === "number" ? body.amount : 0,
      status: "sent",
      validUntil: new Date(Date.now() + 30 * 86400000),
    });
    return NextResponse.json({ ok: true, quote: serializeQuote(quote.toObject()) });
  } catch (e) { return handleApiError(e); }
}
