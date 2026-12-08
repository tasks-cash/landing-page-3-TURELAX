import mongoose, { Schema, models } from "mongoose";

const ProjectMilestoneSchema = new Schema(
  {
    projectId: { type: Schema.Types.ObjectId, ref: "Project", required: true, index: true },
    clientId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true },
    description: String,
    dueDate: String,
    status: { type: String, enum: ["pending", "in_progress", "completed", "overdue"], default: "pending" },
    progress: { type: Number, default: 0, min: 0, max: 100 },
    completedAt: Date,
  },
  { timestamps: true }
);

export const ProjectMilestone =
  models.ProjectMilestone || mongoose.model("ProjectMilestone", ProjectMilestoneSchema);
