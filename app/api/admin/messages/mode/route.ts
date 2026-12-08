import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { parseJsonBody } from "@/lib/api/validate";
import { badRequest } from "@/lib/api/errors";
import { getChatMode, setChatMode, normalizeChatMode } from "@/lib/services/chat-settings";

/**
 * GET /api/admin/messages/mode — current chat-sending mode.
 * PUT /api/admin/messages/mode — switch between "two-sided" and "admin-only".
 *
 * The mode is stored server-side and enforced on every message send.
 */
export async function GET(req: NextRequest) {
  try {
    requireAdminFromRequest(req);
    await connectDB();
    return NextResponse.json({ ok: true, mode: await getChatMode() });
  } catch (error) {
    return authErrorResponse(error);
  }
}

export async function PUT(req: NextRequest) {
  try {
    requireAdminFromRequest(req);
    await connectDB();

    const body = await parseJsonBody<Record<string, unknown>>(req);
    if (!body) return badRequest("Invalid request body");

    const mode = normalizeChatMode(body.mode);
    if (!mode) return badRequest("Invalid chat mode");

    return NextResponse.json({ ok: true, mode: await setChatMode(mode) });
  } catch (error) {
    return authErrorResponse(error);
  }
}