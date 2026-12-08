import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";

const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp", "image/avif", "image/svg+xml"]);
const MAX_BYTES = 6 * 1024 * 1024;

/**
 * POST /api/admin/catalog/upload — store a catalogue image in
 * `public/uploads/turelax/` and return its public URL.
 * (Existing media management remains available for other assets.)
 */
export async function POST(req: NextRequest) {
  try {
    requireAdminFromRequest(req);
    const form = await req.formData();
    const file = form.get("file");
    if (!file || typeof file === "string") {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }
    const blob = file as File;
    if (!ALLOWED.has(blob.type)) {
      return NextResponse.json({ error: "Unsupported file type" }, { status: 400 });
    }
    if (blob.size > MAX_BYTES) {
      return NextResponse.json({ error: "File too large (max 6 MB)" }, { status: 400 });
    }

    const ext = blob.name.includes(".") ? blob.name.split(".").pop()?.toLowerCase() ?? "webp" : "webp";
    const safeExt = ["jpg", "jpeg", "png", "webp", "avif", "svg"].includes(ext) ? ext : "webp";
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${safeExt}`;
    const dir = path.join(process.cwd(), "public", "uploads", "turelax");
    await mkdir(dir, { recursive: true });
    const buffer = Buffer.from(await blob.arrayBuffer());
    await writeFile(path.join(dir, fileName), buffer);

    return NextResponse.json({ success: true, url: `/uploads/turelax/${fileName}` });
  } catch (error) {
    return authErrorResponse(error);
  }
}