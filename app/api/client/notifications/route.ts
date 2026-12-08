import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Notification } from "@/lib/models/Notification";
import { requireClientSession } from "@/lib/auth/require-client";
import { handleApiError, serviceUnavailable } from "@/lib/api/errors";
import { serializeNotification } from "@/lib/serializers/client";

export async function GET() {
  let session;
  try {
    session = await requireClientSession();
  } catch (error) {
    return handleApiError(error);
  }

  try {
    await connectDB();
  } catch {
    return serviceUnavailable();
  }

  try {
    const notifications = await Notification.find({ clientId: session.sub }).sort({
      createdAt: -1,
    });
    return NextResponse.json({
      ok: true,
      notifications: notifications.map(serializeNotification),
    });
  } catch (error) {
    return handleApiError(error);
  }
}
