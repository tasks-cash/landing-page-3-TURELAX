import { Notification } from "@/lib/models/Notification";
import type { Types } from "mongoose";

export async function createNotification(
  clientId: Types.ObjectId | string,
  type: "project" | "invoice" | "payment" | "message" | "support",
  title: string,
  description?: string,
  relatedId?: string
) {
  return Notification.create({
    clientId,
    type,
    title,
    description,
    relatedId,
  });
}
