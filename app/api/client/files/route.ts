import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { ClientFile } from "@/lib/models/ClientFile";
import { User } from "@/lib/models/User";
import { requireClientSession } from "@/lib/auth/require-client";
import { handleApiError, serviceUnavailable } from "@/lib/api/errors";
import { serializeFile } from "@/lib/serializers/client";

export async function GET(req: Request) {
  let session;
  try {
    session = await requireClientSession();
  } catch (error) {
    return handleApiError(error);
  }

  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");

  try {
    await connectDB();
  } catch {
    return serviceUnavailable();
  }

  try {
    const query: Record<string, unknown> = { clientId: session.sub };
    if (category && ["project", "invoice", "support", "general"].includes(category)) {
      query.category = category;
    }

    const files = await ClientFile.find(query).sort({ createdAt: -1 });
    return NextResponse.json({
      ok: true,
      files: files.map(serializeFile),
    });
  } catch (error) {
    return handleApiError(error);
  }
}
