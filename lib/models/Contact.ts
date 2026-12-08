import mongoose, { Schema, models } from "mongoose";
import { simFieldsWithFlag } from "./sim-fields";

export type ContactStatus = "new" | "read" | "replied" | "archived";

/** Real communication events recorded against a contact (never fabricated). */
const ContactEventSchema = new Schema(
  {
    type: {
      type: String,
      enum: [
        "contact_form_submitted",
        "whatsapp_requested",
        "admin_opened_whatsapp",
        "whatsapp_incoming",
        "whatsapp_outgoing",
        "customer_replied",
      ],
      required: true,
    },
    at: { type: Date, default: Date.now },
    by: { type: String, default: "" },
    note: { type: String, default: "" },
    /** True for events that belong to simulated demonstration records. */
    simulated: { type: Boolean, default: false },
  },
  { _id: true }
);

const ContactSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, default: "" },
    subject: { type: String, default: "General Inquiry" },
    message: { type: String, required: true },
    company: { type: String, default: "" },
    projectType: { type: String, default: "" },
    status: {
      type: String,
      default: "new",
      enum: ["new", "read", "replied", "archived"],
    },
    country: { type: String, default: "" },
    source: { type: String, default: "" },
    /** Preferred communication channel (email / whatsapp / telegram / instagram / google-meet). */
    preferredContact: {
      type: String,
      default: "email",
      enum: ["email", "whatsapp", "telegram", "instagram", "google-meet"],
    },
    /** WhatsApp phone number in E.164 format. Empty when unavailable. */
    whatsappNumber: { type: String, default: "" },
    /** Country dialing code (e.g. "+1"). */
    dialingCode: { type: String, default: "" },
    whatsappAvailable: { type: Boolean, default: false },
    /** Set only when a real WhatsApp interaction has been verified. */
    lastWhatsappInteractionAt: { type: Date },
    /** Internal staff note — never sent to the customer. */
    internalNote: { type: String, default: "" },
    /** Communication timeline — only events that actually occurred. */
    communicationEvents: { type: [ContactEventSchema], default: [] },
    ...simFieldsWithFlag,
  },
  { timestamps: true }
);

ContactSchema.index({ status: 1, createdAt: -1 });
ContactSchema.index({ email: 1 });
ContactSchema.index({ preferredContact: 1, status: 1 });
ContactSchema.index({ whatsappNumber: 1 });

export const Contact = models.Contact || mongoose.model("Contact", ContactSchema);
