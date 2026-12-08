import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Contract } from "@/lib/models/Contract";
import { requireClientSession } from "@/lib/auth/require-client";
import { handleApiError, serviceUnavailable } from "@/lib/api/errors";
import { formatDate, shortId, toTitleCase } from "@/lib/utils/format";

function serializeContract(c: Record<string, unknown>) {
  return {
    id: shortId(String(c._id)),
    _id: String(c._id),
    title: c.title,
    contractNumber: c.contractNumber,
    status: toTitleCase(String(c.status)),
    amount: c.amount,
    startDate: c.startDate ? formatDate(c.startDate as Date) : "",
    endDate: c.endDate ? formatDate(c.endDate as Date) : "",
    signedAt: c.signedAt ? formatDate(c.signedAt as Date) : null,
    terms: c.terms || "",
  };
}

export async function GET() {
  let session;
  try { session = await requireClientSession(); } catch (e) { return handleApiError(e); }
  try { await connectDB(); } catch { return serviceUnavailable(); }
  try {
    const items = await Contract.find({ clientId: session.sub }).sort({ createdAt: -1 });
    return NextResponse.json({ ok: true, contracts: items.map((c) => serializeContract(c.toObject())) });
  } catch (e) { return handleApiError(e); }
}
