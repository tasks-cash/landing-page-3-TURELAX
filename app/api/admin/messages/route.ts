import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db/mongodb";
import { Message } from "@/lib/models/Message";
import { Conversation } from "@/lib/models/Conversation";
import { User } from "@/lib/models/User";
import { ClientProfile } from "@/lib/models/ClientProfile";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { parseJsonBody, isNonEmptyString } from "@/lib/api/validate";
import { badRequest } from "@/lib/api/errors";
import { getClientConversationId } from "@/lib/utils/ids";
import { serializeConversation, serializeMessage } from "@/lib/serializers/client";
import { createNotification } from "@/lib/services/notifications";
import { getChatMode } from "@/lib/services/chat-settings";
import { resolveMessageAttachments, linkAttachmentsToMessage } from "@/lib/services/message-attachments";
import { resolveDisplayDateTime } from "@/lib/admin/datetime";

export async function GET(req: NextRequest) {
  try {
    requireAdminFromRequest(req);
    await connectDB();

    // Conversation docs + legacy implicit `${clientId}-support` threads.
    const convDocs = await Conversation.find({}).sort({ updatedAt: -1 }).lean();
    const allConvIds = await Message.distinct("conversationId");
    const known = new Set(convDocs.map((c) => c.conversationId as string));
    const legacyIds = allConvIds.filter((id) => !known.has(id));

    const docsByConv = new Map(convDocs.map((c) => [c.conversationId as string, c]));
    const convIdList = [...allConvIds];
    // Legacy demonstration messages stay hidden; simulated business records
    // (dataOrigin: "simulation") are shown in admin views with a badge.
    const messages = await Message.find({
      conversationId: { $in: convIdList },
      $or: [{ isSimulated: { $ne: true } }, { dataOrigin: "simulation" }],
    }).lean();

    const messagesByConv = new Map<string, typeof messages>();
    for (const m of messages) {
      const key = m.conversationId as string;
      if (!messagesByConv.has(key)) messagesByConv.set(key, []);
      messagesByConv.get(key)!.push(m);
    }

    // Resolve customer identity for every thread.
    const clientIds = new Set<string>();
    for (const c of convDocs) clientIds.add(String(c.clientId));
    for (const id of legacyIds) {
      const m = messagesByConv.get(id)?.[0];
      if (m?.clientId) clientIds.add(String(m.clientId));
    }
    const users = await User.find({ _id: { $in: [...clientIds] } }).select("name email").lean();
    const userMap = new Map(users.map((u) => [String(u._id), u]));

    const conversations = convIdList.map((conversationId) => {
      const doc = docsByConv.get(conversationId);
      const msgs = (messagesByConv.get(conversationId) || []).sort(
        (a, b) =>
          new Date(a.displayedAt || a.createdAt || 0).getTime() -
          new Date(b.displayedAt || b.createdAt || 0).getTime()
      );
      const clientId = String(doc?.clientId || msgs[0]?.clientId || "");
      const user = userMap.get(clientId);
      const unread = msgs.filter((m) => m.from === "client" && !m.read).length;
      const conv = serializeConversation(clientId, user?.name || "Client", msgs, unread, {
        conversationId,
        title: (doc?.title as string) || "",
        status: (doc?.status as string) || "active",
        simulated: (doc as { dataOrigin?: string } | null)?.dataOrigin === "simulation",
      });
      return {
        ...conv,
        id: conversationId,
        clientName: user?.name || "Client",
        clientEmail: user?.email || "",
      };
    });

    conversations.sort((a, b) => {
      const aLast = a.messages[a.messages.length - 1]?.displayedAt || "";
      const bLast = b.messages[b.messages.length - 1]?.displayedAt || "";
      return (bLast || "").localeCompare(aLast || "");
    });

    return NextResponse.json({ ok: true, conversations });
  } catch (error) {
    return authErrorResponse(error);
  }
}
/* ADMIN_MESSAGES_POST */
export async function POST(req: NextRequest) {
  try {
    const session = requireAdminFromRequest(req);
    await connectDB();

    const body = await parseJsonBody<Record<string, unknown>>(req);
    if (!body) return badRequest("Invalid request body");

    const text = isNonEmptyString(body.text) ? body.text.trim() : "";
    if (text.length > 5000) return badRequest("Message is too long");

    // Resolve the target conversation (explicit id, or legacy clientId thread).
    let conversationId = isNonEmptyString(body.conversationId) ? body.conversationId.trim() : "";
    let clientId = "";
    if (conversationId) {
      const doc = await Conversation.findOne({ conversationId }).lean();
      if (doc) {
        clientId = String(doc.clientId);
      } else {
        const existing = await Message.findOne({ conversationId }).select("clientId").lean();
        if (existing?.clientId) {
          clientId = String(existing.clientId);
        } else {
          return badRequest("Conversation not found");
        }
      }
    } else if (isNonEmptyString(body.clientId) && mongoose.isValidObjectId(body.clientId)) {
      clientId = body.clientId.trim();
      conversationId = getClientConversationId(clientId);
    } else {
      return badRequest("A conversation or customer is required");
    }

    const customer = await User.findOne({ _id: clientId, role: "client" }).select("name");
    if (!customer) return badRequest("Selected customer does not exist");

    const admin = await User.findById(session.sub).select("name");

    // SENDER SELECTION (two-sided mode only): the admin may post either as
    // themselves (default) or in the name of a real, active client from the
    // Clients list. Identity is resolved exclusively from the database — no
    // frontend-supplied role or name is ever trusted.
    const requestedSender = isNonEmptyString(body.senderClientId) ? body.senderClientId.trim() : "";
    let senderClient: { _id: mongoose.Types.ObjectId; name: string } | null = null;

    // Chat mode is always resolved server-side, never trusted from the client.
    const chatMode = requestedSender ? await getChatMode() : "admin-only";

    if (requestedSender) {
      if (chatMode !== "two-sided") {
        return badRequest("Sending messages in the name of a customer is disabled in admin-only mode");
      }
      if (!mongoose.isValidObjectId(requestedSender)) return badRequest("Invalid customer reference");

      const candidate = await User.findOne({
        _id: requestedSender,
        role: "client",
        isActive: { $ne: false },
      }).select("name");
      if (!candidate) return badRequest("Selected customer does not exist or is not active");

      const profile = await ClientProfile.findOne({ userId: candidate._id })
        .select("status archived")
        .lean();
      const profileStatus = (profile?.status as string | undefined) ?? "Active";
      if (profile?.archived === true || profileStatus !== "Active") {
        return badRequest("Selected customer does not exist or is not active");
      }

      senderClient = { _id: candidate._id as mongoose.Types.ObjectId, name: candidate.name };
    }

    // Displayed send date/time: optional Date & Time chosen by the admin (for
    // both admin- and customer-sent messages). Missing parts fall back to the
    // current date/time; the exact chosen values are stored in `displayedAt`.
    const displayedAt = resolveDisplayDateTime(
      isNonEmptyString(body.date) ? body.date.trim() : "",
      isNonEmptyString(body.time) ? body.time.trim() : ""
    );

    // Attachments: previously-uploaded files scoped to this conversation and
    // this session user; validated and linked to the message below.
    const attachmentsResult = await resolveMessageAttachments(body.attachments, conversationId, session.sub);
    if (typeof attachmentsResult === "string") return badRequest(attachmentsResult);
    const { metas, ids: attachmentIds } = attachmentsResult;
    if (!text && metas.length === 0) return badRequest("Message text or an attachment is required");

    let message;
    if (senderClient) {
      // Posted in the name of a real customer — shown as an incoming message
      // from that customer. The conversation keeps its own customer link and
      // no new customer record is ever created.
      message = await Message.create({
        conversationId,
        clientId,
        from: "client",
        senderRole: "customer",
        senderId: senderClient._id,
        senderCustomerId: senderClient._id,
        actualCreatorId: session.sub,
        isSimulated: false,
        author: senderClient.name,
        text,
        attachments: metas,
        displayedAt,
        read: true,
      });
    } else {
      message = await Message.create({
        conversationId,
        clientId,
        from: "team",
        senderRole: "admin",
        senderId: session.sub,
        actualCreatorId: session.sub,
        isSimulated: false,
        author: admin?.name || "Administration",
        text,
        attachments: metas,
        displayedAt,
        read: false,
      });
      await createNotification(
        clientId,
        "message",
        "New message from support",
        (text || "Sent you an attachment").slice(0, 80),
        message._id.toString()
      );
    }
    await linkAttachmentsToMessage(attachmentIds, message._id as mongoose.Types.ObjectId);

    // Keep conversation metadata in sync (upserts legacy threads too).
    await Conversation.findOneAndUpdate(
      { conversationId },
      {
        $setOnInsert: { conversationId, clientId, title: "", status: "active", createdBy: session.sub },
        $set: { updatedAt: new Date() },
      },
      { upsert: true }
    );

    return NextResponse.json({
      ok: true,
      message: serializeMessage(message),
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}