import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db/mongodb";
import { Message } from "@/lib/models/Message";
import { Conversation } from "@/lib/models/Conversation";
import { User } from "@/lib/models/User";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { parseJsonBody, isNonEmptyString } from "@/lib/api/validate";
import { badRequest } from "@/lib/api/errors";
import { serializeConversation, serializeMessage } from "@/lib/serializers/client";

/**
 * POST /api/admin/conversations — admin creates a conversation for a customer.
 * Fields: clientId (required), title (optional), firstMessage (optional).
 */
export async function POST(req: NextRequest) {
  try {
    const session = requireAdminFromRequest(req);
    await connectDB();

    const body = await parseJsonBody<Record<string, unknown>>(req);
    if (!body) return badRequest("Invalid request body");

    const clientId = isNonEmptyString(body.clientId) ? body.clientId.trim() : "";
    if (!clientId || !mongoose.isValidObjectId(clientId)) return badRequest("Valid customer is required");

    const customer = await User.findOne({ _id: clientId, role: "client" }).select("name");
    if (!customer) return badRequest("Selected customer does not exist");

    const title = isNonEmptyString(body.title) ? body.title.trim().slice(0, 140) : "";
    const conversationId = new mongoose.Types.ObjectId().toString();

    const conversation = await Conversation.create({
      conversationId,
      clientId,
      title,
      status: "active",
      createdBy: session.sub,
    });

    const firstMessage = isNonEmptyString(body.firstMessage) ? body.firstMessage.trim() : "";
    let message = null;
    if (firstMessage) {
      const admin = await User.findById(session.sub).select("name");
      message = await Message.create({
        conversationId,
        clientId,
        from: "team",
        senderRole: "admin",
        senderId: session.sub,
        actualCreatorId: session.sub,
        isSimulated: false,
        author: admin?.name || "Administration",
        text: firstMessage.slice(0, 5000),
        displayedAt: new Date(),
        read: false,
      });
    }

    return NextResponse.json({
      ok: true,
      conversation: serializeConversation(clientId, customer.name, message ? [message] : [], 0, {
        conversationId,
        title,
        status: conversation.status,
      }),
      message: message ? serializeMessage(message) : null,
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}