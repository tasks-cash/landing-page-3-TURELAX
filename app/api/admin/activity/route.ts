import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { ActivityLog } from "@/lib/models/ActivityLog";
import { User } from "@/lib/models/User";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { formatRelativeTime } from "@/lib/utils/format";

export async function GET(req: NextRequest) {
  try {
    requireAdminFromRequest(req);
    await connectDB();

    const logs = await ActivityLog.find().sort({ createdAt: -1 }).limit(50).lean();
    const clientIds = [...new Set(logs.map((l) => l.clientId?.toString()))];
    const users = await User.find({ _id: { $in: clientIds } }).select("name");
    const userMap = new Map(users.map((u) => [u._id.toString(), u.name]));

    return NextResponse.json({
      ok: true,
      activity: logs.map((log) => ({
        id: log._id.toString(),
        actor: (log.actorName as string) || userMap.get(log.clientId?.toString() || "") || "System",
        action: log.action,
        target: log.description || log.type || "",
        time: formatRelativeTime(log.createdAt),
      })),
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}
