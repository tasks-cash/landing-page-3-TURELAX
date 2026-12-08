import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db/mongodb";
import { SupportTicket } from "@/lib/models/SupportTicket";
import { User } from "@/lib/models/User";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { parseJsonBody } from "@/lib/api/validate";
import { badRequest, notFound } from "@/lib/api/errors";
import { serializeTicket } from "@/lib/serializers/client";

type RouteContext = { params: Promise<{ id: string }> };

async function findTicket(id: string) {
  if (mongoose.isValidObjectId(id)) return SupportTicket.findById(id);
  const tickets = await SupportTicket.find();
  return tickets.find((t) => t._id.toString().slice(-6).toUpperCase() === id.toUpperCase()) || null;
}

export async function GET(req: NextRequest, context: RouteContext) {
  try {
    requireAdminFromRequest(req);
    await connectDB();
    const { id } = await context.params;
    const ticket = await findTicket(id);
    if (!ticket) return notFound("Ticket not found");
    const client = await User.findById(ticket.clientId).select("name");
    return NextResponse.json({
      ok: true,
      ticket: serializeTicket(ticket, client?.name),
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}

export async function PATCH(req: NextRequest, context: RouteContext) {
  try {
    requireAdminFromRequest(req);
    await connectDB();
    const { id } = await context.params;
    const body = await parseJsonBody<Record<string, unknown>>(req);
    if (!body) return badRequest("Invalid request body");

    const ticket = await findTicket(id);
    if (!ticket) return notFound("Ticket not found");

    if (typeof body.status === "string") ticket.status = body.status.toLowerCase();
    if (typeof body.priority === "string") ticket.priority = body.priority.toLowerCase();
    if (typeof body.assignee === "string") ticket.assignee = body.assignee;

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
