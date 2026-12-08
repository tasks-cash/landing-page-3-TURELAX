import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Category } from "@/lib/models/Category";
import { Product } from "@/lib/models/Product";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { categoryPayload } from "@/lib/api/catalog-payloads";

/** PATCH /api/admin/catalog/categories/[id] */
export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    requireAdminFromRequest(req);
    await connectDB();
    const { id } = await params;
    const body = await req.json();
    const updated = await Category.findByIdAndUpdate(id, categoryPayload(body), { new: true });
    if (!updated) return NextResponse.json({ error: "Category not found" }, { status: 404 });
    return NextResponse.json({ success: true, id: String(updated._id) });
  } catch (error) {
    return authErrorResponse(error);
  }
}

/** DELETE /api/admin/catalog/categories/[id] — blocked while products use it. */
export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    requireAdminFromRequest(req);
    await connectDB();
    const { id } = await params;
    const inUse = await Product.countDocuments({ categoryId: id });
    if (inUse > 0) {
      return NextResponse.json(
        { error: "Category is still used by products. Reassign or delete them first." },
        { status: 409 }
      );
    }
    const deleted = await Category.findByIdAndDelete(id);
    if (!deleted) return NextResponse.json({ error: "Category not found" }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (error) {
    return authErrorResponse(error);
  }
}