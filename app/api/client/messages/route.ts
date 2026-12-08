import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Message } from "@/lib/models/Message";
import { Conversation } from "@/lib/models/Conversation";
import { User } from "@/lib/models/User";
import { requireClientSession } from "@/lib/auth/require-client";
import { parseJsonBody, isNonEmptyString } from "@/lib/api/validate";
import { badRequest, handleApiError, serviceUnavailable } from "@/lib/api/errors";
import { getClientConversationId } from "@/lib/utils/ids";
import { serializeConversation, serializeMessage } from "@/lib/serializers/client";
import { createNotification } from "@/lib/services/notifications";
import { resolveMessageAttachments, linkAttachmentsToMessage } from "@/lib/services/message-attachments";
import { resolveDisplayDateTime } from "@/lib/admin/datetime";

/**
 * Customers only ever see their own conversations and only REAL messages —
 * simulated demonstration content is admin-only and is filtered out here.
 */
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
    const userId = session.sub;
    const user = await User.findById(userId).select("name");

    const convDocs = await Conversation.find({ clientId: userId }).sort({ updatedAt: -1 }).lean();
    const ownedConvIds = new Set(convDocs.map((c) => c.conversationId as string));
    ownedConvIds.add(getClientConversationId(userId));

    const messages = await Message.find({
      conversationId: { $in: [...ownedConvIds] },
      clientId: userId,
      isSimulated: { $ne: true },
    }).lean();

    const messagesByConv = new Map<string, typeof messages>();
    for (const m of messages) {
      const key = m.conversationId as string;
      if (!messagesByConv.has(key)) messagesByConv.set(key, []);
      messagesByConv.get(key)!.push(m);
    }

    const docsByConv = new Map(convDocs.map((c) => [c.conversationId as string, c]));

    const conversations = [...ownedConvIds]
      .map((conversationId) => {
        const msgs = (messagesByConv.get(conversationId) || []).sort(
          (a, b) =>
            new Date(a.displayedAt || a.createdAt || 0).getTime() -
            new Date(b.displayedAt || b.createdAt || 0).getTime()
        );
        // A conversation with only simulated content is invisible to the customer.
        if (msgs.length === 0) return null;
        const doc = docsByConv.get(conversationId);
        const unread = msgs.filter((m) => m.from === "team" && !m.read).length;
        return serializeConversation(userId, user?.name || "Client", msgs, unread, {
          conversationId,
          title: (doc?.title as string) || "",
          status: (doc?.status as string) || "active",
        });
      })
      .filter(Boolean);

    return NextResponse.json({
      ok: true,
      conversations,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
/* CLIENT_MESSAGES_POST */
export async function POST(req: Request) {
  let session;
  try {
    session = await requireClientSession();
  } catch (error) {
    return handleApiError(error);
  }

  const body = await parseJsonBody<Record<string, unknown>>(req);
  if (!body) return badRequest("Invalid request body");

  const text = isNonEmptyString(body.text) ? body.text.trim() : "";
  if (text.length > 5000) return badRequest("Message is too long");

  try {
    await connectDB();
  } catch {
    return serviceUnavailable();
  }

  try {
    const userId = session.sub;

    // SECURITY: a customer may only post into their own conversations.
    // The client-supplied conversationId is verified against ownership.
    let conversationId = getClientConversationId(userId);
    if (isNonEmptyString(body.conversationId)) {
      const requested = body.conversationId.trim();
      const owned = await Conversation.findOne({ conversationId: requested, clientId: userId }).lean();
      const isOwnLegacy = requested === getClientConversationId(userId);
      const hasOwnMessages = await Message.exists({ conversationId: requested, clientId: userId });
      if (!owned && !isOwnLegacy && !hasOwnMessages) {
        return badRequest("Conversation not found");
      }
      conversationId = requested;
    }

    const user = await User.findById(userId).select("name");

    // Attachments uploaded by this client for this conversation.
    const attachmentsResult = await resolveMessageAttachments(body.attachments, conversationId, userId);
    if (typeof attachmentsResult === "string") return badRequest(attachmentsResult);
    const { metas, ids: attachmentIds } = attachmentsResult;
    if (!text && metas.length === 0) return badRequest("Message text or an attachment is required");

    // Customers can never set sender identity or simulation flags.
    // Optional Date & Time pickers choose the displayed timestamp; missing
    // parts fall back to the current date/time.
    const message = await Message.create({
      conversationId,
      clientId: userId,
      from: "client",
      senderRole: "customer",
      senderId: userId,
      actualCreatorId: userId,
      isSimulated: false,
      author: user?.name || "Client",
      text,
      attachments: metas,
      displayedAt: resolveDisplayDateTime(
        isNonEmptyString(body.date) ? body.date.trim() : "",
        isNonEmptyString(body.time) ? body.time.trim() : ""
      ),
      read: true,
      attachmentPlaceholder: isNonEmptyString(body.attachmentPlaceholder)
        ? body.attachmentPlaceholder
        : undefined,
    });
    await linkAttachmentsToMessage(attachmentIds, message._id);

    await Conversation.findOneAndUpdate(
      { conversationId },
      {
        $setOnInsert: { conversationId, clientId: userId, title: "", status: "active" },
        $set: { updatedAt: new Date() },
      },
      { upsert: true }
    );

    await createNotification(
      userId,
      "message",
      "Message sent",
      "Your message has been delivered to the team.",
      message._id.toString()
    );

    return NextResponse.json({
      ok: true,
      message: serializeMessage(message),
    });
  } catch (error) {
    return handleApiError(error);
  }
}