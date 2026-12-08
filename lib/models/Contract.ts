import mongoose, { Schema, models } from "mongoose";

const ContractSchema = new Schema(
  {
    clientId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    projectId: { type: Schema.Types.ObjectId, ref: "Project" },
    title: { type: String, required: true },
    contractNumber: { type: String, required: true, unique: true },
    status: { type: String, enum: ["draft", "sent", "signed", "active", "expired", "cancelled"], default: "draft" },
    amount: { type: Number, default: 0 },
    startDate: Date,
    endDate: Date,
    signedAt: Date,
    documentUrl: String,
    terms: String,
  },
  { timestamps: true }
);

export const Contract = models.Contract || mongoose.model("Contract", ContractSchema);
