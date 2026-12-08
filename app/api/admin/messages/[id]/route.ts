import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db/mongodb";
import { Message } from "@/lib/models/Message";
import { User } from "@/lib/models/User";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { parseJsonBody, isNonEmptyString } from "@/lib/api/validate";
import { badRequest, notFound, forbidden } from "@/lib/api/errors";
import { serializeMessage } from "@/lib/serializers/client";
import { getChatMode } from "@/lib/services/chat-settings";

type RouteContext = { params: Promise<{ id: string }> };

/**
 * PATCH /api/admin/messages/[id] — edit a message's text.
 *
 * Rules enforced server-side (never trusted from the client):
 * - Customer-authored messages ("from": "client") can only be edited while
 *   two-sided mode is active. In admin-only mode this is rejected even for
 *   direct API calls.
 * - Admin-authored messages stay editable regardless of the chat mode,
 *   per the administration permissions.
 *
 * Previous values are appended to `editHistory` with the responsible admin;
 * audit timestamps (`createdAt` / `updatedAt`) are never rewritten.
 */
export async function PATCH(req: NextRequest, context: RouteContext) {
  try {
    const session = requireAdminFromRequest(req);
    await connectDB();
    const { id } = await context.params;
    if (!mongoose.isValidObjectId(id)) return badRequest("Invalid message id");

    const message = await Message.findById(id);
    if (!message) return notFound("Message not found");

    const isCustomerMessage = message.from === "client";
    if (isCustomerMessage) {
      const chatMode = await getChatMode();
      if (chatMode !== "two-sided") {
        return forbidden("Editing customer messages is disabled in admin-only mode");
      }
    }

    const body = await parseJsonBody<Record<string, unknown>>(req);
    if (!body) return badRequest("Invalid request body");

    const nextText = isNonEmptyString(body.text) ? body.text.trim() : null;
    if (nextText === null) return badRequest("Message text is required");
    if (nextText.length > 5000) return badRequest("Message is too long");
    if (!message.attachments?.length && !nextText) return badRequest("Message text is required");
    if (nextText === (message.text || "")) return badRequest("No changes to save");

    const admin = await User.findById(session.sub).select("name");

    // Keep previous values in the edit history before applying changes.
    message.editHistory.push({
      content: message.text || "",
      displayedAt: message.displayedAt || message.createdAt,
      editedAt: new Date(),
      editedBy: new mongoose.Types.ObjectId(session.sub),
      editedByName: admin?.name || "Admin",
    } as never);
    message.text = nextText;

    await message.save();

    return NextResponse.json({ ok: true, message: serializeMessage(message) });
  } catch (error) {
    return authErrorResponse(error);
  }
}