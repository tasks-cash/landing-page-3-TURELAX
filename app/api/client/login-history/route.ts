import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { LoginSession } from "@/lib/models/LoginSession";
import { requireClientSession } from "@/lib/auth/require-client";
import { handleApiError, serviceUnavailable } from "@/lib/api/errors";
import { formatDate } from "@/lib/utils/format";

export async function GET() {
  let session;
  try { session = await requireClientSession(); } catch (e) { return handleApiError(e); }
  try { await connectDB(); } catch { return serviceUnavailable(); }
  try {
    const sessions = await LoginSession.find({ userId: session.sub }).sort({ loggedInAt: -1 }).limit(50);
    return NextResponse.json({
      ok: true,
      sessions: sessions.map((s) => ({
        id: s._id.toString(),
        ipAddress: s.ipAddress || "Unknown",
        userAgent: s.userAgent || "Unknown device",
        location: s.location || "Unknown",
        success: s.success,
        loggedInAt: formatDate(s.loggedInAt),
      })),
    });
  } catch (e) { return handleApiError(e); }
}
