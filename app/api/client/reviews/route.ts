import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Review } from "@/lib/models/Review";
import { requireClientSession } from "@/lib/auth/require-client";
import { parseJsonBody, isNonEmptyString } from "@/lib/api/validate";
import { badRequest, handleApiError, serviceUnavailable } from "@/lib/api/errors";
import { formatDate, shortId, toTitleCase } from "@/lib/utils/format";

function serializeReview(r: Record<string, unknown>) {
  return {
    id: shortId(String(r._id)),
    _id: String(r._id),
    rating: r.rating,
    title: r.title || "",
    comment: r.comment,
    status: toTitleCase(String(r.status)),
    date: formatDate(r.createdAt as Date),
  };
}

export async function GET() {
  let session;
  try { session = await requireClientSession(); } catch (e) { return handleApiError(e); }
  try { await connectDB(); } catch { return serviceUnavailable(); }
  try {
    const items = await Review.find({ clientId: session.sub }).sort({ createdAt: -1 });
    return NextResponse.json({ ok: true, reviews: items.map((r) => serializeReview(r.toObject())) });
  } catch (e) { return handleApiError(e); }
}

export async function POST(req: Request) {
  let session;
  try { session = await requireClientSession(); } catch (e) { return handleApiError(e); }
  const body = await parseJsonBody<Record<string, unknown>>(req);
  if (!body) return badRequest("Invalid request");
  const comment = isNonEmptyString(body.comment) ? body.comment.trim() : null;
  const rating = typeof body.rating === "number" ? body.rating : parseInt(String(body.rating || "0"), 10);
  if (!comment || rating < 1 || rating > 5) return badRequest("Rating (1-5) and comment required");
  try { await connectDB(); } catch { return serviceUnavailable(); }
  try {
    const review = await Review.create({
      clientId: session.sub,
      rating,
      title: isNonEmptyString(body.title) ? body.title : "",
      comment,
      status: "pending",
    });
    return NextResponse.json({ ok: true, review: serializeReview(review.toObject()) });
  } catch (e) { return handleApiError(e); }
}
