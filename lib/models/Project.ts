import mongoose, { Schema, models } from "mongoose";
import { simFieldsWithFlag } from "./sim-fields";

const TaskSchema = new Schema(
  { label: { type: String, required: true }, done: { type: Boolean, default: false } },
  { _id: true }
);

/** Project media asset (cover / gallery image with alt text). */
const ProjectMediaSchema = new Schema(
  {
    url: { type: String, required: true },
    kind: { type: String, enum: ["cover", "gallery"], default: "gallery" },
    alt: { type: String, default: "" },
    description: { type: String, default: "" },
  },
  { _id: true }
);

/** Deliverable produced for the project. */
const DeliverableSchema = new Schema(
  { name: { type: String, required: true }, format: String, deliveredAt: Date },
  { _id: true }
);

/** Revision request recorded against the project. */
const RevisionSchema = new Schema(
  { content: { type: String, required: true }, at: Date, by: String },
  { _id: true }
);

const MilestoneSchema = new Schema(
  {
    title: { type: String, required: true },
    date: String,
    status: { type: String, enum: ["done", "current", "upcoming"], default: "upcoming" },
    description: String,
  },
  { _id: true }
);

const ProjectSchema = new Schema(
  {
    clientId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    name: { type: String, required: true },
    service: String,
    description: String,
    status: {
      type: String,
      enum: ["planning", "design", "development", "review", "delivered"],
      default: "planning",
    },
    progress: { type: Number, default: 0, min: 0, max: 100 },
    deadline: String,
    startDate: String,
    budget: { type: Number, default: 0 },
    budgetRange: String,
    team: [String],
    livePreviewUrl: { type: String, default: "" },
    tasks: [TaskSchema],
    milestones: [MilestoneSchema],
    timeline: [MilestoneSchema],
    notes: String,
    internalNotes: String,
    nextMilestone: String,
    /** Linked order (Order.projectId is the primary link). */
    orderId: { type: Schema.Types.ObjectId, ref: "Order", index: true },
    /** Cover / gallery media for the project. */
    media: { type: [ProjectMediaSchema], default: [] },
    deliverables: { type: [DeliverableSchema], default: [] },
    revisions: { type: [RevisionSchema], default: [] },
    designer: { type: String, default: "" },
    portfolioEligible: { type: Boolean, default: false },
    ...simFieldsWithFlag,
  },
  { timestamps: true }
);

export const Project = models.Project || mongoose.model("Project", ProjectSchema);
