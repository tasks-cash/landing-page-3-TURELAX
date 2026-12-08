import { formatDate, getInitials } from "@/lib/utils/format";
import { formatDateTime } from "@/lib/admin/datetime";

/* eslint-disable @typescript-eslint/no-explicit-any */

export function serializeAdminClient(
  user: any,
  profile: any,
  stats?: {
    projectsCount?: number;
    totalSpent?: number;
    ordersCount?: number;
    totalInvoiced?: number;
    totalPaid?: number;
    outstandingBalance?: number;
  }
) {
  const name = user.name as string;
  return {
    id: user._id.toString(),
    name,
    initials: getInitials(name),
    email: user.email,
    phone: profile?.phone || "",
    company: profile?.company || user.company || "",
    country: profile?.country || "",
    city: profile?.city || "",
    address: profile?.address || profile?.billingAddress?.line1 || "",
    customerType: profile?.customerType || "Individual",
    projectsCount: stats?.projectsCount ?? 0,
    ordersCount: stats?.ordersCount ?? 0,
    totalSpent: stats?.totalSpent ?? 0,
    totalInvoiced: stats?.totalInvoiced ?? 0,
    totalPaid: stats?.totalPaid ?? 0,
    outstandingBalance: stats?.outstandingBalance ?? 0,
    status: profile?.status || "Active",
    archived: profile?.archived === true,
    joined: formatDate(user.createdAt),
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
    /**
     * Business creation timestamp (registeredAt) — editable; falls back to the
     * real `createdAt` for records created before this field existed.
     */
    registeredAt: profile?.registeredAt || user.createdAt,
    registeredLabel: formatDateTime(profile?.registeredAt || user.createdAt),
    notes: profile?.notes || "",
    isActive: user.isActive !== false,
    isSimulated: Boolean(user.isSimulated),
    /** Internal test account — hidden from normal customer views. */
    isTestAccount: Boolean(user.isTestAccount),
    /** Contact / profile enrichment (simulation-aware). */
    preferredContact: profile?.preferredContact || "",
    whatsappNumber: profile?.whatsappNumber || "",
    dialingCode: profile?.dialingCode || "",
    customerId: profile?.customerId || "",
    industry: profile?.industry || "",
    language: profile?.language || "",
    timezone: profile?.timezone || "",
    website: profile?.website || "",
    estimatedBudget: profile?.estimatedBudget || "",
    leadSource: profile?.leadSource || "",
  };
}

export function serializeAdminActivity(log: any, actorName?: string) {
  return {
    id: log._id.toString(),
    actor: actorName || log.actorName || "System",
    action: log.action,
    target: log.target || log.description || "",
    time: formatDate(log.createdAt),
  };
}
