import mongoose, { Schema, models } from "mongoose";

const FileSchema = new Schema(
  {
    clientId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    projectId: { type: Schema.Types.ObjectId, ref: "Project" },
    name: { type: String, required: true },
    originalName: { type: String, required: true },
    mimeType: String,
    size: { type: Number, default: 0 },
    category: {
      type: String,
      enum: ["project", "invoice", "support", "general"],
      default: "general",
    },
    uploadedBy: String,
    storagePath: { type: String, required: true },
  },
  { timestamps: true }
);

export const ClientFile = models.ClientFile || mongoose.model("ClientFile", FileSchema);
