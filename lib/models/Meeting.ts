import mongoose, { Schema, models } from "mongoose";
import { simFieldsWithFlag } from "./sim-fields";

const MeetingSchema = new Schema(
  {
    clientId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    projectId: { type: Schema.Types.ObjectId, ref: "Project" },
    title: { type: String, required: true },
    scheduledAt: { type: Date, required: true },
    duration: { type: Number, default: 30 },
    status: { type: String, enum: ["scheduled", "completed", "cancelled", "rescheduled"], default: "scheduled" },
    meetingLink: String,
    notes: String,
    attendees: [String],
    ...simFieldsWithFlag,
  },
  { timestamps: true }
);

export const Meeting = models.Meeting || mongoose.model("Meeting", MeetingSchema);
