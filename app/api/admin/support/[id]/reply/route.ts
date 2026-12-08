import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { SupportTicket } from "@/lib/models/SupportTicket";
import { User } from "@/lib/models/User";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { parseJsonBody, isNonEmptyString } from "@/lib/api/validate";
import { badRequest, notFound } from "@/lib/api/errors";
import { serializeTicket } from "@/lib/serializers/client";
import mongoose from "mongoose";

type RouteContext = { params: Promise<{ id: string }> };

async function findTicket(id: string) {
  if (mongoose.isValidObjectId(id)) return SupportTicket.findById(id);
  const tickets = await SupportTicket.find();
  return tickets.find((t) => t._id.toString().slice(-6).toUpperCase() === id.toUpperCase()) || null;
}

export async function POST(req: NextRequest, context: RouteContext) {
  try {
    const session = requireAdminFromRequest(req);
    await connectDB();
    const { id } = await context.params;
    const body = await parseJsonBody<Record<string, unknown>>(req);
    if (!body) return badRequest("Invalid request body");

    const text = isNonEmptyString(body.text) ? body.text.trim() : null;
    if (!text) return badRequest("Reply text is required");

    const ticket = await findTicket(id);
    if (!ticket) return notFound("Ticket not found");

    const admin = await User.findById(session.sub).select("name");
    ticket.replies.push({ from: "admin", author: admin?.name || "Support", text });
    ticket.status = "pending";
    ticket.preview = text.slice(0, 120);
    await ticket.save();

    const client = await User.findById(ticket.clientId).select("name");
    return NextResponse.json({
      ok: true,
      ticket: serializeTicket(ticket, client?.name),
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}
