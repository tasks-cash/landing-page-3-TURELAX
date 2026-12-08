import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db/mongodb";
import { SupportTicket } from "@/lib/models/SupportTicket";
import { User } from "@/lib/models/User";
import { requireClientSession } from "@/lib/auth/require-client";
import { parseJsonBody, isNonEmptyString } from "@/lib/api/validate";
import { badRequest, handleApiError, notFound, serviceUnavailable } from "@/lib/api/errors";
import { serializeTicket } from "@/lib/serializers/client";

type RouteContext = { params: Promise<{ id: string }> };

export async function POST(req: Request, context: RouteContext) {
  let session;
  try {
    session = await requireClientSession();
  } catch (error) {
    return handleApiError(error);
  }

  const { id } = await context.params;
  const body = await parseJsonBody<Record<string, unknown>>(req);
  if (!body) return badRequest("Invalid request body");

  const text = isNonEmptyString(body.text) ? body.text.trim() : isNonEmptyString(body.message) ? body.message.trim() : null;
  if (!text) return badRequest("Reply text is required");

  try {
    await connectDB();
  } catch {
    return serviceUnavailable();
  }

  try {
    let ticket = mongoose.isValidObjectId(id)
      ? await SupportTicket.findOne({ _id: id, clientId: session.sub })
      : null;

    if (!ticket) {
      const tickets = await SupportTicket.find({ clientId: session.sub });
      ticket =
        tickets.find((t) => t._id.toString().slice(-6).toUpperCase() === id.toUpperCase()) || null;
    }

    if (!ticket) return notFound("Ticket not found");

    const user = await User.findById(session.sub).select("name");
    ticket.replies.push({ from: "client", author: user?.name || "Client", text });
    if (ticket.status === "resolved" || ticket.status === "closed") {
      ticket.status = "open";
    }
    ticket.preview = text.slice(0, 120);
    await ticket.save();

    return NextResponse.json({
      ok: true,
      ticket: serializeTicket(ticket, user?.name),
    });
  } catch (error) {
    return handleApiError(error);
  }
}
