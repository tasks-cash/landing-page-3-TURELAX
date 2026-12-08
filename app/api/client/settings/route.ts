import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { ClientProfile } from "@/lib/models/ClientProfile";
import { requireClientSession } from "@/lib/auth/require-client";
import { parseJsonBody } from "@/lib/api/validate";
import { badRequest, handleApiError, serviceUnavailable } from "@/lib/api/errors";

export async function GET() {
  let session;
  try { session = await requireClientSession(); } catch (e) { return handleApiError(e); }
  try { await connectDB(); } catch { return serviceUnavailable(); }
  try {
    const profile = await ClientProfile.findOne({ userId: session.sub });
    return NextResponse.json({
      ok: true,
      settings: {
        timezone: profile?.timezone || "America/Denver",
        language: profile?.language || "en",
        currency: profile?.currency || "USD",
        emailNotifications: profile?.notificationPreferences?.invoices ?? true,
        theme: profile?.theme || "dark",
      },
    });
  } catch (e) { return handleApiError(e); }
}

export async function PATCH(req: Request) {
  let session;
  try { session = await requireClientSession(); } catch (e) { return handleApiError(e); }
  const body = await parseJsonBody<Record<string, unknown>>(req);
  if (!body) return badRequest("Invalid request");
  try { await connectDB(); } catch { return serviceUnavailable(); }
  try {
    const updates: Record<string, string> = {};
    if (typeof body.timezone === "string") updates.timezone = body.timezone;
    if (typeof body.language === "string") updates.language = body.language;
    if (typeof body.currency === "string") updates.currency = body.currency;
    if (typeof body.theme === "string") updates.theme = body.theme;

    const profile = await ClientProfile.findOneAndUpdate(
      { userId: session.sub },
      { $set: updates },
      { upsert: true, new: true }
    );
    return NextResponse.json({ ok: true, settings: profile });
  } catch (e) { return handleApiError(e); }
}
