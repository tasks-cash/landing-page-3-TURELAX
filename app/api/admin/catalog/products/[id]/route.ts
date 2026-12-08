import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Product } from "@/lib/models/Product";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { productPayload, resolveProductRefs } from "@/lib/api/catalog-payloads";

/** PATCH /api/admin/catalog/products/[id] — update a product. */
export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    requireAdminFromRequest(req);
    await connectDB();
    const { id } = await params;
    const body = await req.json();
    const payload = productPayload(body);
    const refs = await resolveProductRefs(body);
    const updated = await Product.findByIdAndUpdate(id, { ...payload, ...refs }, { new: true });
    if (!updated) return NextResponse.json({ error: "Product not found" }, { status: 404 });
    return NextResponse.json({ success: true, id: String(updated._id) });
  } catch (error) {
    return authErrorResponse(error);
  }
}

/** DELETE /api/admin/catalog/products/[id] — delete a product. */
export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    requireAdminFromRequest(req);
    await connectDB();
    const { id } = await params;
    const deleted = await Product.findByIdAndDelete(id);
    if (!deleted) return NextResponse.json({ error: "Product not found" }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (error) {
    return authErrorResponse(error);
  }
}