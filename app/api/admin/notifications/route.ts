import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Notification } from "@/lib/models/Notification";
import { User } from "@/lib/models/User";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { serializeNotification } from "@/lib/serializers/client";

export async function GET(req: NextRequest) {
  try {
    requireAdminFromRequest(req);
    await connectDB();

    const notifications = await Notification.find()
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();

    const clientIds = [...new Set(notifications.map((n) => n.clientId?.toString()).filter(Boolean))];
    const users = await User.find({ _id: { $in: clientIds } }).select("name email");
    const userMap = new Map(users.map((u) => [u._id.toString(), u]));

    return NextResponse.json({
      ok: true,
      notifications: notifications.map((n) => ({
        ...serializeNotification(n),
        clientId: n.clientId?.toString() || "",
        clientName: userMap.get(n.clientId?.toString() || "")?.name || "",
        clientEmail: userMap.get(n.clientId?.toString() || "")?.email || "",
      })),
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}
