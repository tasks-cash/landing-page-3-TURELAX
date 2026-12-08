import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { ApiKey, generateApiKey } from "@/lib/models/ApiKey";
import { requireClientSession } from "@/lib/auth/require-client";
import { parseJsonBody, isNonEmptyString } from "@/lib/api/validate";
import { badRequest, handleApiError, notFound, serviceUnavailable } from "@/lib/api/errors";
import { formatDate } from "@/lib/utils/format";

export async function GET() {
  let session;
  try { session = await requireClientSession(); } catch (e) { return handleApiError(e); }
  try { await connectDB(); } catch { return serviceUnavailable(); }
  try {
    const keys = await ApiKey.find({ clientId: session.sub, isActive: true }).sort({ createdAt: -1 });
    return NextResponse.json({
      ok: true,
      keys: keys.map((k) => ({
        id: k._id.toString(),
        name: k.name,
        keyPrefix: k.keyPrefix,
        lastUsedAt: k.lastUsedAt ? formatDate(k.lastUsedAt) : "Never",
        createdAt: formatDate(k.createdAt),
      })),
    });
  } catch (e) { return handleApiError(e); }
}

export async function POST(req: Request) {
  let session;
  try { session = await requireClientSession(); } catch (e) { return handleApiError(e); }
  const body = await parseJsonBody<Record<string, unknown>>(req);
  const name = isNonEmptyString(body?.name) ? body.name.trim() : "Default Key";
  try { await connectDB(); } catch { return serviceUnavailable(); }
  try {
    const { raw, prefix, hash } = generateApiKey();
    const key = await ApiKey.create({ clientId: session.sub, name, keyPrefix: prefix, keyHash: hash });
    return NextResponse.json({
      ok: true,
      key: { id: key._id.toString(), name, keyPrefix: prefix, rawKey: raw },
    });
  } catch (e) { return handleApiError(e); }
}
