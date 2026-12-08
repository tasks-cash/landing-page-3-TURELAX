import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Notification } from "@/lib/models/Notification";
import { requireClientSession } from "@/lib/auth/require-client";
import { handleApiError, serviceUnavailable } from "@/lib/api/errors";

export async function PATCH() {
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
    await Notification.updateMany({ clientId: session.sub, read: false }, { read: true });
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleApiError(error);
  }
}
