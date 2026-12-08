import mongoose, { Schema, models } from "mongoose";

const TicketReplySchema = new Schema(
  {
    from: { type: String, enum: ["client", "team"], required: true },
    author: { type: String, required: true },
    text: { type: String, required: true },
  },
  { timestamps: true }
);

const SupportTicketSchema = new Schema(
  {
    clientId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    subject: { type: String, required: true },
    priority: {
      type: String,
      enum: ["low", "medium", "high", "urgent"],
      default: "medium",
    },
    status: {
      type: String,
      enum: ["open", "pending", "resolved", "closed"],
      default: "open",
    },
    assignee: { type: String, default: "Support Team" },
    preview: String,
    replies: [TicketReplySchema],
  },
  { timestamps: true }
);

export const SupportTicket =
  models.SupportTicket || mongoose.model("SupportTicket", SupportTicketSchema);
