import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Meeting } from "@/lib/models/Meeting";
import { requireClientSession } from "@/lib/auth/require-client";
import { parseJsonBody, isNonEmptyString } from "@/lib/api/validate";
import { badRequest, handleApiError, serviceUnavailable } from "@/lib/api/errors";
import { formatDate, formatRelativeTime, shortId, toTitleCase } from "@/lib/utils/format";

function serializeMeeting(m: Record<string, unknown>) {
  return {
    id: shortId(String(m._id)),
    _id: String(m._id),
    title: m.title,
    scheduledAt: formatDate(m.scheduledAt as Date),
    scheduledAtRelative: formatRelativeTime(m.scheduledAt as Date),
    duration: m.duration,
    status: toTitleCase(String(m.status)),
    meetingLink: m.meetingLink || "",
    notes: m.notes || "",
    attendees: m.attendees || [],
  };
}

export async function GET() {
  let session;
  try { session = await requireClientSession(); } catch (e) { return handleApiError(e); }
  try { await connectDB(); } catch { return serviceUnavailable(); }
  try {
    const items = await Meeting.find({ clientId: session.sub }).sort({ scheduledAt: -1 });
    return NextResponse.json({ ok: true, meetings: items.map((m) => serializeMeeting(m.toObject())) });
  } catch (e) { return handleApiError(e); }
}

export async function POST(req: Request) {
  let session;
  try { session = await requireClientSession(); } catch (e) { return handleApiError(e); }
  const body = await parseJsonBody<Record<string, unknown>>(req);
  if (!body) return badRequest("Invalid request");
  const title = isNonEmptyString(body.title) ? body.title.trim() : null;
  const scheduledAt = isNonEmptyString(body.scheduledAt) ? new Date(body.scheduledAt) : null;
  if (!title || !scheduledAt || Number.isNaN(scheduledAt.getTime())) return badRequest("Title and valid date required");
  try { await connectDB(); } catch { return serviceUnavailable(); }
  try {
    const meeting = await Meeting.create({
      clientId: session.sub,
      title,
      scheduledAt,
      duration: typeof body.duration === "number" ? body.duration : 30,
      notes: isNonEmptyString(body.notes) ? body.notes : "",
      status: "scheduled",
    });
    return NextResponse.json({ ok: true, meeting: serializeMeeting(meeting.toObject()) });
  } catch (e) { return handleApiError(e); }
}
