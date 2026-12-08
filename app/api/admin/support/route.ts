import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { SupportTicket } from "@/lib/models/SupportTicket";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { serializeTicket } from "@/lib/serializers/client";
import { buildClientNameMap, resolveClientName } from "@/lib/admin/helpers";

export async function GET(req: NextRequest) {
  try {
    requireAdminFromRequest(req);
    await connectDB();

    const tickets = await SupportTicket.find().sort({ updatedAt: -1 }).limit(200);
    const nameMap = await buildClientNameMap(tickets.map((t) => t.clientId));

    return NextResponse.json({
      ok: true,
      tickets: tickets.map((t) => serializeTicket(t, resolveClientName(nameMap, t.clientId))),
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}
