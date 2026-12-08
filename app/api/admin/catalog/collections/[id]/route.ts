import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Collection } from "@/lib/models/Collection";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { collectionPayload } from "@/lib/api/catalog-payloads";

/** PATCH /api/admin/catalog/collections/[id] */
export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    requireAdminFromRequest(req);
    await connectDB();
    const { id } = await params;
    const body = await req.json();
    const updated = await Collection.findByIdAndUpdate(id, collectionPayload(body), { new: true });
    if (!updated) return NextResponse.json({ error: "Collection not found" }, { status: 404 });
    return NextResponse.json({ success: true, id: String(updated._id) });
  } catch (error) {
    return authErrorResponse(error);
  }
}

/** DELETE /api/admin/catalog/collections/[id] */
export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    requireAdminFromRequest(req);
    await connectDB();
    const { id } = await params;
    const deleted = await Collection.findByIdAndDelete(id);
    if (!deleted) return NextResponse.json({ error: "Collection not found" }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (error) {
    return authErrorResponse(error);
  }
}