import mongoose, { Schema, models } from "mongoose";
import { simFieldsWithFlag } from "./sim-fields";

/**
 * Conversation metadata for customer ↔ administration chat.
 *
 * Messages keep their own `conversationId` string; this collection adds the
 * management fields (title, archive status) for conversations the admin opens.
 * Legacy `${clientId}-support` threads that pre-date this model are surfaced
 * by the API even without a document here.
 */
const ConversationSchema = new Schema(
  {
    conversationId: { type: String, required: true, unique: true, index: true },
    clientId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, default: "" },
    /**
     * Legacy flag from the removed demonstration feature. Kept only so old
     * rows remain readable; never set on new conversations.
     */
    isDemo: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ["active", "archived"],
      default: "active",
    },
    createdBy: { type: Schema.Types.ObjectId, ref: "User" },
    ...simFieldsWithFlag,
  },
  { timestamps: true }
);

ConversationSchema.index({ clientId: 1, updatedAt: -1 });

export const Conversation = models.Conversation || mongoose.model("Conversation", ConversationSchema);