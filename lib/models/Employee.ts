import mongoose, { Schema, models } from "mongoose";
import { simFieldsWithFlag } from "./sim-fields";

/**
 * Employee profile — the SANA Digital team roster (exactly 20 members,
 * including SANA as the primary administrator / owner).
 *
 * Fictional profiles created for development are explicitly simulated and
 * use non-deliverable email addresses; no real employment records are
 * invented. Earnings are computed from project allocation data — never
 * stored as authoritative totals here.
 */
const EmployeeSchema = new Schema(
  {
    /** Unique employee ID, e.g. SAN-EMP-001. */
    employeeId: { type: String, required: true, unique: true, index: true },
    /** Linked login account (User) when the member has portal access. */
    userId: { type: Schema.Types.ObjectId, ref: "User", index: true, sparse: true },
    name: { type: String, required: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    role: {
      type: String,
      enum: [
        "super_admin", "administrator", "operations_manager", "project_manager",
        "designer", "developer", "finance_manager", "customer_support",
        "sales_representative", "customer",
      ],
      default: "designer",
    },
    /** Job title shown in the team directory, e.g. "Senior UI/UX Designer". */
    position: { type: String, default: "" },
    department: {
      type: String,
      enum: ["Leadership", "Operations", "Design", "Development", "Quality", "Content", "Support", "Sales", "Finance"],
      default: "Design",
    },
    status: {
      type: String,
      enum: ["active", "invited", "inactive"],
      default: "active",
    },
    avatar: { type: String, default: "" },
    joinDate: { type: Date, default: Date.now },
    lastLogin: { type: Date },
    /** Free-form permission keys — enforced by lib/auth/rbac checks. */
    permissions: { type: [String], default: [] },
    phone: { type: String, default: "" },
    notes: { type: String, default: "" },
    ...simFieldsWithFlag,
  },
  { timestamps: true }
);

EmployeeSchema.index({ department: 1, status: 1 });

export const Employee = models.Employee || mongoose.model("Employee", EmployeeSchema);