import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { connectDB } from "@/lib/db/mongodb";
import { ClientFile } from "@/lib/models/ClientFile";
import { User } from "@/lib/models/User";
import { requireClientSession } from "@/lib/auth/require-client";
import { badRequest, handleApiError, serviceUnavailable } from "@/lib/api/errors";
import { serializeFile } from "@/lib/serializers/client";

const UPLOAD_DIR = path.join(process.cwd(), "uploads");
const MAX_SIZE = 10 * 1024 * 1024; // 10MB

export async function POST(req: Request) {
  let session;
  try {
    session = await requireClientSession();
  } catch (error) {
    return handleApiError(error);
  }

  try {
    await connectDB();
  } catch {
    return serviceUnavailable();
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const category = (formData.get("category") as string) || "general";
    const projectId = formData.get("projectId") as string | null;

    if (!file) return badRequest("File is required");
    if (file.size > MAX_SIZE) return badRequest("File exceeds 10MB limit");
    if (!["project", "invoice", "support", "general"].includes(category)) {
      return badRequest("Invalid category");
    }

    await mkdir(UPLOAD_DIR, { recursive: true });

    const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
    const storagePath = path.join(UPLOAD_DIR, safeName);
    const buffer = Buffer.from(await file.arrayBuffer());
    await writeFile(storagePath, buffer);

    const user = await User.findById(session.sub).select("name");
    const record = await ClientFile.create({
      clientId: session.sub,
      projectId: projectId || undefined,
      name: file.name,
      originalName: file.name,
      mimeType: file.type,
      size: file.size,
      category,
      uploadedBy: user?.name || "Client",
      storagePath: safeName,
    });

    return NextResponse.json({
      ok: true,
      file: serializeFile(record),
    });
  } catch (error) {
    return handleApiError(error);
  }
}
