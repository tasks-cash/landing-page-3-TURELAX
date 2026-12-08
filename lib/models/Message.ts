import mongoose, { Schema, models } from "mongoose";
import { simFields } from "./sim-fields";

const MessageEditHistorySchema = new Schema(
  {
    content: String,
    displayedAt: Date,
    editedAt: { type: Date, default: Date.now },
    editedBy: { type: Schema.Types.ObjectId, ref: "User" },
    editedByName: String,
  },
  { _id: false }
);

/**
 * Denormalized attachment metadata embedded in the message for cheap
 * serialization. The binary lives on disk; `attachmentId` references the
 * `MessageAttachment` document used for access control.
 */
const MessageAttachmentMetaSchema = new Schema(
  {
    attachmentId: { type: Schema.Types.ObjectId, ref: "MessageAttachment", required: true },
    name: String,
    mimeType: String,
    size: { type: Number, default: 0 },
    kind: { type: String, enum: ["image", "file"], default: "file" },
    ext: String,
  },
  { _id: false }
);

const MessageSchema = new Schema(
  {
    conversationId: { type: String, required: true, index: true },
    clientId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    from: { type: String, enum: ["client", "team"], required: true },
    /** Displayed sender side of the chat ("admin" | "customer"). Derived from `from` on legacy rows. */
    senderRole: { type: String, enum: ["admin", "customer"] },
    senderId: { type: Schema.Types.ObjectId, ref: "User" },
    /**
     * When an admin posts in the name of a customer (two-sided mode), this is
     * the real customer being represented. Validated on write against the
     * database. Undefined for admin-authored messages.
     */
    senderCustomerId: { type: Schema.Types.ObjectId, ref: "User" },
    /** The real person who created this message (never the represented identity). */
    actualCreatorId: { type: Schema.Types.ObjectId, ref: "User", index: true },
    /** Legacy demonstration messages — hidden everywhere and never delivered. */
    isSimulated: { type: Boolean, default: false, index: true },
    author: { type: String, required: true },
    /** Optional when the message carries attachments only. */
    text: { type: String, default: "" },
    /** Displayed business timestamp — independent of the immutable audit `createdAt`. */
    displayedAt: { type: Date, index: true },
    /** Edit history kept for auditability. */
    editHistory: { type: [MessageEditHistorySchema], default: [] },
    /** Images/files attached to this message. */
    attachments: { type: [MessageAttachmentMetaSchema], default: [] },
    read: { type: Boolean, default: false },
    attachmentPlaceholder: String,
    ...simFields,
  },
  { timestamps: true }
);

export const Message = models.Message || mongoose.model("Message", MessageSchema);
