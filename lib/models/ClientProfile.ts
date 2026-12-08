import mongoose, { Schema, models } from "mongoose";
import { simFieldsWithFlag } from "./sim-fields";

const NotificationPrefsSchema = new Schema(
  {
    projects: { type: Boolean, default: true },
    invoices: { type: Boolean, default: true },
    messages: { type: Boolean, default: true },
    support: { type: Boolean, default: true },
    payment: { type: Boolean, default: true },
    marketing: { type: Boolean, default: false },
  },
  { _id: false }
);

const BillingAddressSchema = new Schema(
  {
    line1: String,
    city: String,
    state: String,
    postalCode: String,
    country: String,
  },
  { _id: false }
);

const ClientProfileSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    phone: String,
    country: String,
    city: String,
    address: String,
    company: String,
    website: String,
    industry: String,
    companySize: String,
    customerType: {
      type: String,
      enum: ["Individual", "Business"],
      default: "Individual",
    },
    /**
     * Business customer creation timestamp (date + time), chosen manually by
     * the admin. Fully editable. Deliberately separate from the schema
     * `createdAt` audit timestamp, which must never be overwritten.
     * Records without it fall back to the user's `createdAt` for display.
     */
    registeredAt: { type: Date },
    notes: { type: String, default: "" },
    archived: { type: Boolean, default: false },
    archivedAt: Date,
    billingContactName: String,
    billingEmail: String,
    taxId: String,
    preferredPaymentMethod: {
      type: String,
      enum: ["payoneer", "stripe", "bank_transfer", "custom"],
      default: "payoneer",
    },
    billingAddress: BillingAddressSchema,
    notificationPreferences: { type: NotificationPrefsSchema, default: () => ({}) },
    status: { type: String, enum: ["Active", "Pending", "Suspended", "Inactive", "Archived"], default: "Active" },
    timezone: { type: String, default: "Europe/Athens" },
    language: { type: String, default: "en" },
    currency: { type: String, default: "USD" },
    theme: { type: String, default: "dark" },
    twoFactorEnabled: { type: Boolean, default: false },
    /** Preferred contact channel (email / whatsapp / telegram / instagram). */
    preferredContact: { type: String, default: "" },
    /** Unique business customer ID, e.g. SNC-2601-0042. */
    customerId: { type: String, index: true, sparse: true },
    /** Estimated customer budget (display string, e.g. "€2,000–€5,000"). */
    estimatedBudget: { type: String, default: "" },
    /** Where the customer came from (Referral, Website, Social…). */
    leadSource: { type: String, default: "" },
    /** WhatsApp number in E.164 (safe placeholder range for simulated). */
    whatsappNumber: { type: String, default: "" },
    /** Country dialing code (e.g. "+49"). */
    dialingCode: { type: String, default: "" },
    ...simFieldsWithFlag,
  },
  { timestamps: true }
);

ClientProfileSchema.index({ "billingAddress.country": 1 });
ClientProfileSchema.index({ status: 1, archived: 1 });

export const ClientProfile =
  models.ClientProfile || mongoose.model("ClientProfile", ClientProfileSchema);
