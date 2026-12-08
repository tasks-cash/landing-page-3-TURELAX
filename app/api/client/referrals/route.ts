import { NextResponse } from "next/server";
import crypto from "crypto";
import { connectDB } from "@/lib/db/mongodb";
import { Referral } from "@/lib/models/Referral";
import { requireClientSession } from "@/lib/auth/require-client";
import { parseJsonBody, isNonEmptyString, validateEmail } from "@/lib/api/validate";
import { badRequest, handleApiError, serviceUnavailable } from "@/lib/api/errors";
import { formatDate, toTitleCase } from "@/lib/utils/format";

export async function GET() {
  let session;
  try { session = await requireClientSession(); } catch (e) { return handleApiError(e); }
  try { await connectDB(); } catch { return serviceUnavailable(); }
  try {
    let code = await Referral.findOne({ clientId: session.sub, referredEmail: { $exists: false } });
    if (!code) {
      const referralCode = `SANA-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;
      code = await Referral.create({ clientId: session.sub, referralCode, status: "pending" });
    }
    const referrals = await Referral.find({ clientId: session.sub, referredEmail: { $exists: true, $ne: null } });
    return NextResponse.json({
      ok: true,
      referralCode: code.referralCode,
      referrals: referrals.map((r) => ({
        id: r._id.toString(),
        email: r.referredEmail,
        name: r.referredName,
        status: toTitleCase(r.status),
        rewardAmount: r.rewardAmount,
        date: formatDate(r.createdAt),
      })),
    });
  } catch (e) { return handleApiError(e); }
}

export async function POST(req: Request) {
  let session;
  try { session = await requireClientSession(); } catch (e) { return handleApiError(e); }
  const body = await parseJsonBody<Record<string, unknown>>(req);
  const email = validateEmail(body?.email);
  const name = isNonEmptyString(body?.name) ? body.name.trim() : "";
  if (!email) return badRequest("Valid email required");
  try { await connectDB(); } catch { return serviceUnavailable(); }
  try {
    const base = await Referral.findOne({ clientId: session.sub, referredEmail: { $exists: false } });
    const referral = await Referral.create({
      clientId: session.sub,
      referralCode: base?.referralCode || `SANA-${crypto.randomBytes(4).toString("hex").toUpperCase()}`,
      referredEmail: email,
      referredName: name,
      status: "pending",
    });
    return NextResponse.json({ ok: true, referral: { id: referral._id.toString(), email, status: "Pending" } });
  } catch (e) { return handleApiError(e); }
}
