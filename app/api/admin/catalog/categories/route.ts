import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Category } from "@/lib/models/Category";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { categoryPayload } from "@/lib/api/catalog-payloads";
import { mapCategory } from "@/lib/catalog/queries";

/** GET /api/admin/catalog/categories */
export async function GET(req: NextRequest) {
  try {
    requireAdminFromRequest(req);
    await connectDB();
    const categories = await Category.find().sort({ displayOrder: 1 }).lean();
    return NextResponse.json({
      categories: categories.map((c) => mapCategory(c as Record<string, unknown>)),
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}

/** POST /api/admin/catalog/categories */
export async function POST(req: NextRequest) {
  try {
    requireAdminFromRequest(req);
    await connectDB();
    const body = await req.json();
    const payload = categoryPayload(body);
    if (!payload.slug || !payload.name.fr) {
      return NextResponse.json({ error: "slug and name.fr are required" }, { status: 400 });
    }
    const existing = await Category.findOne({ slug: payload.slug }).lean();
    if (existing) {
      return NextResponse.json({ error: "A category with this slug already exists" }, { status: 409 });
    }
    const created = await Category.create(payload);
    return NextResponse.json({ success: true, id: String(created._id) });
  } catch (error) {
    return authErrorResponse(error);
  }
}