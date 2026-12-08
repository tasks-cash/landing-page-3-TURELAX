import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { ActivityLog } from "@/lib/models/ActivityLog";
import { requireClientSession } from "@/lib/auth/require-client";
import { handleApiError, serviceUnavailable } from "@/lib/api/errors";
import { formatRelativeTime } from "@/lib/utils/format";

export async function GET() {
  let session;
  try { session = await requireClientSession(); } catch (e) { return handleApiError(e); }
  try { await connectDB(); } catch { return serviceUnavailable(); }
  try {
    const logs = await ActivityLog.find({ clientId: session.sub }).sort({ createdAt: -1 }).limit(100);
    return NextResponse.json({
      ok: true,
      logs: logs.map((l) => ({
        id: l._id.toString(),
        type: l.type,
        action: l.action,
        description: l.description || "",
        time: formatRelativeTime(l.createdAt),
        ipAddress: l.ipAddress || "",
      })),
    });
  } catch (e) { return handleApiError(e); }
}
