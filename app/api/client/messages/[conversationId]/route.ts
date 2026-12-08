import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Message } from "@/lib/models/Message";
import { Conversation } from "@/lib/models/Conversation";
import { User } from "@/lib/models/User";
import { requireClientSession } from "@/lib/auth/require-client";
import { handleApiError, serviceUnavailable } from "@/lib/api/errors";
import { getClientConversationId } from "@/lib/utils/ids";
import { serializeConversation } from "@/lib/serializers/client";

type RouteContext = { params: Promise<{ conversationId: string }> };

export async function GET(_req: Request, context: RouteContext) {
  let session;
  try {
    session = await requireClientSession();
  } catch (error) {
    return handleApiError(error);
  }

  const { conversationId } = await context.params;

  try {
    await connectDB();
  } catch {
    return serviceUnavailable();
  }

  try {
    const user = await User.findById(session.sub).select("name");

    // SECURITY: only the owning customer may open a conversation.
    const ownsDoc = await Conversation.exists({ conversationId, clientId: session.sub });
    const ownsMessages = await Message.exists({ conversationId, clientId: session.sub, isSimulated: { $ne: true } });
    const isOwnLegacy = conversationId === getClientConversationId(session.sub);
    if (!ownsDoc && !ownsMessages && !isOwnLegacy) {
      return NextResponse.json({ error: "Conversation not found" }, { status: 404 });
    }

    // Customers never see simulated demonstration messages.
    const messages = await Message.find({
      clientId: session.sub,
      conversationId,
      isSimulated: { $ne: true },
    }).sort({ createdAt: 1 });

    await Message.updateMany(
      { clientId: session.sub, conversationId, from: "team", read: false },
      { read: true }
    );

    const unread = 0;
    const conversation = serializeConversation(
      session.sub,
      user?.name || "Client",
      messages,
      unread,
      { conversationId }
    );

    return NextResponse.json({ ok: true, conversation });
  } catch (error) {
    return handleApiError(error);
  }
}
