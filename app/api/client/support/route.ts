import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { SupportTicket } from "@/lib/models/SupportTicket";
import { User } from "@/lib/models/User";
import { requireClientSession } from "@/lib/auth/require-client";
import { parseJsonBody, isNonEmptyString } from "@/lib/api/validate";
import { badRequest, handleApiError, serviceUnavailable } from "@/lib/api/errors";
import { serializeTicket } from "@/lib/serializers/client";
import { createNotification } from "@/lib/services/notifications";

const VALID_PRIORITIES = ["low", "medium", "high", "urgent"] as const;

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
    const user = await User.findById(session.sub).select("name");
    const tickets = await SupportTicket.find({ clientId: session.sub }).sort({ updatedAt: -1 });
    return NextResponse.json({
      ok: true,
      tickets: tickets.map((t) => serializeTicket(t, user?.name)),
    });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(req: Request) {
  let session;
  try {
    session = await requireClientSession();
  } catch (error) {
    return handleApiError(error);
  }

  const body = await parseJsonBody<Record<string, unknown>>(req);
  if (!body) return badRequest("Invalid request body");

  const subject = isNonEmptyString(body.subject) ? body.subject.trim() : null;
  const message = isNonEmptyString(body.message) ? body.message.trim() : isNonEmptyString(body.text) ? body.text.trim() : null;
  const priority = isNonEmptyString(body.priority) ? body.priority.toLowerCase() : "medium";

  if (!subject || !message) return badRequest("Subject and message are required");
  if (!VALID_PRIORITIES.includes(priority as (typeof VALID_PRIORITIES)[number])) {
    return badRequest("Invalid priority");
  }

  try {
    await connectDB();
  } catch {
    return serviceUnavailable();
  }

  try {
    const user = await User.findById(session.sub).select("name");
    const ticket = await SupportTicket.create({
      clientId: session.sub,
      subject,
      priority,
      status: "open",
      preview: message.slice(0, 120),
      replies: [{ from: "client", author: user?.name || "Client", text: message }],
    });

    await createNotification(
      session.sub,
      "support",
      "Support ticket created",
      subject,
      ticket._id.toString()
    );

    return NextResponse.json({
      ok: true,
      ticket: serializeTicket(ticket, user?.name),
    });
  } catch (error) {
    return handleApiError(error);
  }
}
