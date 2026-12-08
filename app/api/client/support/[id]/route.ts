import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db/mongodb";
import { SupportTicket } from "@/lib/models/SupportTicket";
import { User } from "@/lib/models/User";
import { requireClientSession } from "@/lib/auth/require-client";
import { handleApiError, notFound, serviceUnavailable } from "@/lib/api/errors";
import { serializeTicket } from "@/lib/serializers/client";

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
    return NextResponse.json({
      ok: true,
      ticket: serializeTicket(ticket, user?.name),
    });
  } catch (error) {
    return handleApiError(error);
  }
}
