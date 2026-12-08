import mongoose, { Schema, models } from "mongoose";

/**
 * Global chat-sending mode for the admin Message Center.
 *
 * - "two-sided": the admin may post as themselves or in the name of a real,
 *   active client (the message appears as an incoming customer message).
 * - "admin-only": only admin-authored messages are accepted; posting in the
 *   name of a client is rejected by the backend.
 *
 * Stored in the database so the mode survives reloads and is enforced
 * server-side (never trusted from the frontend alone).
 */
const ChatSettingsSchema = new Schema(
  {
    key: { type: String, default: "chat-mode", unique: true },
    mode: {
      type: String,
      enum: ["two-sided", "admin-only"],
      default: "admin-only",
    },
  },
  { timestamps: true }
);

export const ChatSettings =
  models.ChatSettings || mongoose.model("ChatSettings", ChatSettingsSchema);