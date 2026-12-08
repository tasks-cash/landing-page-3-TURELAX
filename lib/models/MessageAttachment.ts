import mongoose, { Schema, models } from "mongoose";

/**
 * A file uploaded for a chat message (image or document).
 *
 * Binary data lives on disk in the shared `uploads/` storage (same system as
 * invoice/client files) — never inside MongoDB. This document keeps only the
 * metadata plus the scoping fields used for access control:
 *
 * - `conversationId` — the conversation the upload belongs to.
 * - `uploaderId` / `uploaderRole` — who uploaded it (admin or client session).
 * - `messageId` — set once the attachment is linked to a message; uploads
 *   without a message are pending and never served to the other party.
 */
const MessageAttachmentSchema = new Schema(
  {
    conversationId: { type: String, required: true, index: true },
    uploaderId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    uploaderRole: { type: String, enum: ["admin", "client"], required: true },
    messageId: { type: Schema.Types.ObjectId, ref: "Message", index: true },
    /** Original file name shown in the UI. */
    name: { type: String, required: true },
    /** Sanitized file name inside the uploads/ directory. */
    storageName: { type: String, required: true },
    mimeType: { type: String, required: true },
    size: { type: Number, default: 0 },
    kind: { type: String, enum: ["image", "file"], default: "file" },
    ext: { type: String, default: "" },
  },
  { timestamps: true }
);

export const MessageAttachment =
  models.MessageAttachment || mongoose.model("MessageAttachment", MessageAttachmentSchema);