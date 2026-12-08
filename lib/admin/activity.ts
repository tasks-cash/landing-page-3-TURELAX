import { ActivityLog } from "@/lib/models/ActivityLog";

export type AdminActivityInput = {
  type: string;
  action: string;
  description?: string;
  clientId?: string | null;
  actorName?: string;
  entityType?: string;
  entityId?: string;
  metadata?: Record<string, unknown>;
};

/**
 * Persist an activity/audit event. Never throws — logging must not break
 * the operation that triggered it. All events are real persisted records;
 * nothing historical is fabricated.
 */
export async function logAdminActivity(input: AdminActivityInput): Promise<void> {
  try {
    await ActivityLog.create({
      clientId: input.clientId || undefined,
      actorName: input.actorName || "Admin",
      type: input.type,
      action: input.action,
      description: input.description || "",
      entityType: input.entityType || "",
      entityId: input.entityId || "",
      metadata: input.metadata || {},
    });
  } catch (error) {
    console.error("[activity-log]", error);
  }
}