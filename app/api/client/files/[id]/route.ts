import { NextResponse } from "next/server";
import { unlink } from "fs/promises";
import path from "path";
import { connectDB } from "@/lib/db/mongodb";
import { ClientFile } from "@/lib/models/ClientFile";
import { requireClientSession } from "@/lib/auth/require-client";
import { handleApiError, notFound, serviceUnavailable } from "@/lib/api/errors";

const UPLOAD_DIR = path.join(process.cwd(), "uploads");

type RouteContext = { params: Promise<{ id: string }> };

export async function DELETE(_req: Request, context: RouteContext) {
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
    const file = await ClientFile.findOne({ _id: id, clientId: session.sub });
    if (!file) return notFound("File not found");

    try {
      await unlink(path.join(UPLOAD_DIR, file.storagePath));
    } catch {
      // File may already be removed from disk
    }

    await file.deleteOne();
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleApiError(error);
  }
}
