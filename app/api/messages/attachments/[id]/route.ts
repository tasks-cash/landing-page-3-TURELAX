import { NextRequest, NextResponse } from "next/server";
import { readFile } from "fs/promises";
import path from "path";
import { connectDB } from "@/lib/db/mongodb";
import { Conversation } from "@/lib/models/Conversation";
import { Message } from "@/lib/models/Message";
import { MessageAttachment } from "@/lib/models/MessageAttachment";
import { getSessionFromRequest } from "@/lib/auth/get-session";
import { authErrorResponse, AuthError } from "@/lib/auth/require-client";
import { notFound, badRequest } from "@/lib/api/errors";
import { getClientConversationId } from "@/lib/utils/ids";

const UPLOAD_DIR = path.join(process.cwd(), "uploads");

type RouteContext = { params: Promise<{ id: string }> };

/**
 * GET /api/messages/attachments/[id] — view or download a message attachment.
 *
 * Access control: admins may open any attachment; clients only attachments
 * belonging to conversations they own (or uploads they made themselves).
 * `?download=1` forces a download instead of inline display.
 */
export async function GET(req: NextRequest, context: RouteContext) {
  try {
    const session = getSessionFromRequest(req);
    if (!session) throw new AuthError("Authentication required");
    const isTeam = session.role === "admin" || session.role === "super_admin";
    if (!isTeam && session.role !== "client") throw new AuthError("Access denied", 403);

    await connectDB();

    const { id } = await context.params;
    if (!/^[a-fA-F0-9]{24}$/.test(id)) return badRequest("Invalid attachment id");

    const attachment = await MessageAttachment.findById(id).lean();
    if (!attachment) return notFound("Attachment not found");

    if (!isTeam) {
      const ownsDoc = await Conversation.exists({
        conversationId: attachment.conversationId as string,
        clientId: session.sub,
      });
      const isOwnLegacy = attachment.conversationId === getClientConversationId(session.sub);
      const ownsMessage = attachment.messageId
        ? await Message.exists({ _id: attachment.messageId, clientId: session.sub })
        : false;
      const isOwnUpload = String(attachment.uploaderId) === session.sub;
      if (!ownsDoc && !isOwnLegacy && !ownsMessage && !isOwnUpload) {
        return notFound("Attachment not found");
      }
    }

    const filePath = path.join(UPLOAD_DIR, path.basename(attachment.storageName as string));
    let data: Buffer;
    try {
      data = await readFile(filePath);
    } catch {
      return notFound("Attachment file is missing");
    }

    const download = req.nextUrl.searchParams.get("download") === "1";
    const safeName = (attachment.name as string) || "attachment";
    const headers = new Headers({
      "Content-Type": (attachment.mimeType as string) || "application/octet-stream",
      "Content-Length": String(data.length),
      "Cache-Control": "private, max-age=3600",
      "Content-Disposition": `${download ? "attachment" : "inline"}; filename="${encodeURIComponent(safeName)}"`,
    });
    return new NextResponse(new Uint8Array(data), { status: 200, headers });
  } catch (error) {
    return authErrorResponse(error);
  }
}