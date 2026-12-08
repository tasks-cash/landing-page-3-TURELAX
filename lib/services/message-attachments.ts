import mongoose from "mongoose";
import { MessageAttachment } from "@/lib/models/MessageAttachment";

export const MAX_ATTACHMENTS_PER_MESSAGE = 10;

export type AttachmentMeta = {
  attachmentId: mongoose.Types.ObjectId;
  name: string;
  mimeType: string;
  size: number;
  kind: "image" | "file";
  ext: string;
};

/**
 * Validate previously-uploaded attachments before linking them to a message.
 *
 * Every id must:
 * - be a valid ObjectId,
 * - belong to the same conversation the message is posted into,
 * - have been uploaded by the same session user,
 * - not be linked to another message already.
 *
 * Returns the metadata to embed into the message, or an error string.
 */
export async function resolveMessageAttachments(
  rawIds: unknown,
  conversationId: string,
  uploaderId: string
): Promise<{ metas: AttachmentMeta[]; ids: mongoose.Types.ObjectId[] } | string> {
  if (rawIds === undefined || rawIds === null) return { metas: [], ids: [] };
  if (!Array.isArray(rawIds)) return "Invalid attachments payload";
  if (rawIds.length > MAX_ATTACHMENTS_PER_MESSAGE) {
    return `A message can carry at most ${MAX_ATTACHMENTS_PER_MESSAGE} attachments`;
  }

  const ids: mongoose.Types.ObjectId[] = [];
  for (const raw of rawIds) {
    if (typeof raw !== "string" || !/^[a-fA-F0-9]{24}$/.test(raw)) return "Invalid attachment reference";
    ids.push(new mongoose.Types.ObjectId(raw));
  }
  if (ids.length === 0) return { metas: [], ids: [] };

  const docs = await MessageAttachment.find({ _id: { $in: ids } });
  if (docs.length !== ids.length) return "One or more attachments no longer exist";

  const byId = new Map(docs.map((d) => [d._id.toString(), d]));
  const metas: AttachmentMeta[] = [];
  for (const id of ids) {
    const doc = byId.get(id.toString())!;
    if (doc.conversationId !== conversationId) {
      return "An attachment does not belong to this conversation";
    }
    if (doc.messageId) return "An attachment is already linked to another message";
    if (String(doc.uploaderId) !== uploaderId) return "An attachment was uploaded by a different user";
    metas.push({
      attachmentId: doc._id as mongoose.Types.ObjectId,
      name: doc.name,
      mimeType: doc.mimeType,
      size: doc.size ?? 0,
      kind: doc.kind === "image" ? "image" : "file",
      ext: doc.ext || "",
    });
  }
  return { metas, ids };
}

/** Mark the uploaded attachments as linked to the given message. */
export async function linkAttachmentsToMessage(
  ids: mongoose.Types.ObjectId[],
  messageId: mongoose.Types.ObjectId
): Promise<void> {
  if (!ids.length) return;
  await MessageAttachment.updateMany({ _id: { $in: ids } }, { $set: { messageId } });
}