import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Conversation } from "@/lib/models/Conversation";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { parseJsonBody, isNonEmptyString } from "@/lib/api/validate";
import { badRequest, notFound } from "@/lib/api/errors";

type RouteContext = { params: Promise<{ id: string }> };

/**
 * PATCH /api/admin/conversations/[id] — archive/restore or rename.
 * `id` is the conversationId string.
 */
export async function PATCH(req: NextRequest, context: RouteContext) {
  try {
    requireAdminFromRequest(req);
    await connectDB();
    const { id } = await context.params;

    const body = await parseJsonBody<Record<string, unknown>>(req);
    if (!body) return badRequest("Invalid request body");

    const conversation = await Conversation.findOne({ conversationId: id });
    if (!conversation) return notFound("Conversation not found");

    // IMMUTABLE CUSTOMER LINK (Phase 8): a conversation is permanently bound
    // to its customer. Any attempt to reassign the customer is rejected —
    // moving messages between customers is never allowed. To chat with a
    // different customer, create a new conversation.
    const requestedCustomer = body.clientId ?? body.customerId ?? body.senderCustomerId;
    if (
      requestedCustomer !== undefined &&
      requestedCustomer !== null &&
      String(requestedCustomer) !== String(conversation.clientId)
    ) {
      return badRequest(
        "The conversation customer cannot be changed. Create a new conversation for a different customer."
      );
    }

    if (body.status !== undefined) {
      const status = String(body.status).toLowerCase();
      if (status !== "active" && status !== "archived") return badRequest("Invalid status");
      conversation.status = status;
    }
    if (typeof body.title === "string") {
      conversation.title = body.title.trim().slice(0, 140);
    }

    await conversation.save();

    return NextResponse.json({
      ok: true,
      conversation: {
        conversationId: conversation.conversationId,
        clientId: conversation.clientId.toString(),
        title: conversation.title,
        status: conversation.status,
      },
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}