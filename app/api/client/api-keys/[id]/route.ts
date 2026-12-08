import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { ApiKey } from "@/lib/models/ApiKey";
import { requireClientSession } from "@/lib/auth/require-client";
import { handleApiError, notFound, serviceUnavailable } from "@/lib/api/errors";

type Ctx = { params: Promise<{ id: string }> };

export async function DELETE(_req: Request, ctx: Ctx) {
  let session;
  try { session = await requireClientSession(); } catch (e) { return handleApiError(e); }
  const { id } = await ctx.params;
  try { await connectDB(); } catch { return serviceUnavailable(); }
  try {
    const key = await ApiKey.findOneAndUpdate({ _id: id, clientId: session.sub }, { isActive: false });
    if (!key) return notFound("API key not found");
    return NextResponse.json({ ok: true });
  } catch (e) { return handleApiError(e); }
}
