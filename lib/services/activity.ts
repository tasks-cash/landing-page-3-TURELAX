import { ActivityLog } from "@/lib/models/ActivityLog";
import type { Types } from "mongoose";

export async function logActivity(
  clientId: Types.ObjectId | string,
  type: string,
  action: string,
  description?: string,
  metadata?: Record<string, unknown>,
  req?: Request
) {
  const ipAddress = req?.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req?.headers.get("x-real-ip") || undefined;
  const userAgent = req?.headers.get("user-agent") || undefined;
  return ActivityLog.create({ clientId, type, action, description, metadata, ipAddress, userAgent });
}
