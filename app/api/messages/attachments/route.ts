import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db/mongodb";
import { Conversation } from "@/lib/models/Conversation";
import { Message } from "@/lib/models/Message";
import { MessageAttachment } from "@/lib/models/MessageAttachment";
import { getSessionFromRequest } from "@/lib/auth/get-session";
import { authErrorResponse, AuthError } from "@/lib/auth/require-client";
import { isNonEmptyString } from "@/lib/api/validate";
import { badRequest } from "@/lib/api/errors";
import { getClientConversationId } from "@/lib/utils/ids";

const UPLOAD_DIR = path.join(process.cwd(), "uploads");
const MAX_IMAGE_SIZE = 10 * 1024 * 1024; // 10MB
const MAX_FILE_SIZE = 25 * 1024 * 1024; // 25MB

/** Allowed extension → accepted MIME types. Both are validated on upload. */
const IMAGE_TYPES: Record<string, string[]> = {
  jpg: ["image/jpeg"],
  jpeg: ["image/jpeg"],
  png: ["image/png"],
  webp: ["image/webp"],
};

const FILE_TYPES: Record<string, string[]> = {
  pdf: ["application/pdf"],
  doc: ["application/msword"],
  docx: ["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
  xls: ["application/vnd.ms-excel"],
  xlsx: ["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],
  ppt: ["application/vnd.ms-powerpoint"],
  pptx: ["application/vnd.openxmlformats-officedocument.presentationml.presentation"],
  txt: ["text/plain"],
  csv: ["text/csv", "text/plain"],
  zip: ["application/zip", "application/x-zip-compressed"],
  psd: ["image/vnd.adobe.photoshop", "application/x-photoshop", "application/octet-stream"],
  ai: ["application/postscript", "application/pdf", "application/octet-stream"],
};

export function validateAttachmentFile(file: File): { ext: string; kind: "image" | "file"; mime: string } | string {
  const ext = (file.name.split(".").pop() || "").toLowerCase();
  const mime = (file.type || "").toLowerCase();

  const imageMimes = IMAGE_TYPES[ext];
  const fileMimes = FILE_TYPES[ext];
  if (!imageMimes && !fileMimes) {
    return "Unsupported file type. Allowed: JPG, JPEG, PNG, WEBP, PDF, DOC(X), XLS(X), PPT(X), TXT, CSV, ZIP, PSD, AI";
  }

  const kind: "image" | "file" = imageMimes ? "image" : "file";
  const accepted = imageMimes || fileMimes || [];
  const resolvedMime = mime || accepted[0];
  if (mime && !accepted.includes(mime)) {
    return `File type "${mime}" does not match the .${ext} extension`;
  }

  const maxSize = kind === "image" ? MAX_IMAGE_SIZE : MAX_FILE_SIZE;
  if (file.size > maxSize) {
    return kind === "image" ? "Image exceeds the 10MB limit" : "File exceeds the 25MB limit";
  }
  if (file.size === 0) return "File is empty";

  return { ext, kind, mime: resolvedMime };
}

/**
 * POST /api/messages/attachments — upload an image/file for a chat message.
 *
 * Accepts admin and client sessions. The conversation is verified (clients
 * may only upload into their own conversations) and the file is validated on
 * extension, MIME type and size. Binary data is stored on disk in `uploads/`;
 * only metadata lives in MongoDB.
 */
export async function POST(req: NextRequest) {
  try {
    const session = getSessionFromRequest(req);
    if (!session) throw new AuthError("Authentication required");
    const isTeam = session.role === "admin" || session.role === "super_admin";
    const isClient = session.role === "client";
    if (!isTeam && !isClient) throw new AuthError("Access denied", 403);

    await connectDB();

    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const conversationId = ((formData.get("conversationId") as string) || "").trim();
    if (!file) return badRequest("File is required");
    if (!isNonEmptyString(conversationId) || conversationId.length > 120) {
      return badRequest("A conversation is required");
    }

    // Conversation scoping: clients may only upload into their own threads.
    const convDoc = await Conversation.findOne({ conversationId }).lean();
    const hasMessages = await Message.exists({ conversationId });
    if (isClient) {
      const ownsDoc = Boolean(convDoc && String(convDoc.clientId) === session.sub);
      const isOwnLegacy = conversationId === getClientConversationId(session.sub);
      const ownsMessages = await Message.exists({ conversationId, clientId: session.sub });
      if (!ownsDoc && !isOwnLegacy && !ownsMessages) {
        return badRequest("Conversation not found");
      }
    } else if (!convDoc && !hasMessages) {
      return badRequest("Conversation not found");
    }

    const check = validateAttachmentFile(file);
    if (typeof check === "string") return badRequest(check);
    const { ext, kind, mime } = check;

    await mkdir(UPLOAD_DIR, { recursive: true });
    const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`.slice(0, 180);
    const buffer = Buffer.from(await file.arrayBuffer());
    await writeFile(path.join(UPLOAD_DIR, safeName), buffer);

    const record = await MessageAttachment.create({
      conversationId,
      uploaderId: new mongoose.Types.ObjectId(session.sub),
      uploaderRole: isTeam ? "admin" : "client",
      name: file.name.slice(0, 200),
      storageName: safeName,
      mimeType: mime,
      size: file.size,
      kind,
      ext,
    });

    return NextResponse.json({
      ok: true,
      attachment: {
        id: record._id.toString(),
        name: record.name,
        mimeType: record.mimeType,
        size: record.size,
        kind: record.kind,
        ext: record.ext,
        url: `/api/messages/attachments/${record._id.toString()}`,
      },
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}