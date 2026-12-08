import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Notification } from "@/lib/models/Notification";
import { requireClientSession } from "@/lib/auth/require-client";
import { handleApiError, notFound, serviceUnavailable } from "@/lib/api/errors";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(_req: Request, context: RouteContext) {
  let session;
  try {
    session = await requireClientSession();
  } catch (error) {
    return handleApiError(error);
  }

  const { id } = await context.params;

  try {
    await connectDB();
  } catch {
    return serviceUnavailable();
  }

  try {
    const notification = await Notification.findOneAndUpdate(
      { _id: id, clientId: session.sub },
      { read: true },
      { new: true }
    );
    if (!notification) return notFound("Notification not found");
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleApiError(error);
  }
}
