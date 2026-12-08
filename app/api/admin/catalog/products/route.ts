import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Product } from "@/lib/models/Product";
import { Category } from "@/lib/models/Category";
import { Collection } from "@/lib/models/Collection";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { productPayload, resolveProductRefs } from "@/lib/api/catalog-payloads";
import { mapProduct } from "@/lib/catalog/queries";

/** GET /api/admin/catalog/products — list all products (including drafts). */
export async function GET(req: NextRequest) {
  try {
    requireAdminFromRequest(req);
    await connectDB();
    const [products, categories, collections] = await Promise.all([
      Product.find().sort({ displayOrder: 1 }).lean(),
      Category.find().lean(),
      Collection.find().lean(),
    ]);
    const catSlug = new Map(categories.map((c) => [String(c._id), String(c.slug)]));
    const colSlug = new Map(collections.map((c) => [String(c._id), String(c.slug)]));
    return NextResponse.json({
      products: products.map((p) => {
        const raw = p as Record<string, unknown>;
        const ids = Array.isArray(raw.collectionIds) ? raw.collectionIds.map(String) : [];
        return mapProduct(
          raw,
          catSlug.get(String(raw.categoryId ?? "")) ?? "",
          ids.map((id) => colSlug.get(id) ?? "").filter(Boolean)
        );
      }),
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}

/** POST /api/admin/catalog/products — create a product. */
export async function POST(req: NextRequest) {
  try {
    requireAdminFromRequest(req);
    await connectDB();
    const body = await req.json();
    const payload = productPayload(body);
    if (!payload.slug || !payload.name.fr) {
      return NextResponse.json({ error: "slug and name.fr are required" }, { status: 400 });
    }
    const refs = await resolveProductRefs(body);
    const existing = await Product.findOne({ slug: payload.slug }).lean();
    if (existing) {
      return NextResponse.json({ error: "A product with this slug already exists" }, { status: 409 });
    }
    const created = await Product.create({ ...payload, ...refs });
    return NextResponse.json({ success: true, id: String(created._id) });
  } catch (error) {
    return authErrorResponse(error);
  }
}