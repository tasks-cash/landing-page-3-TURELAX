import { NextRequest, NextResponse } from "next/server";
import { getProductBySlug, getProducts } from "@/lib/catalog/queries";

/**
 * GET /api/catalog/products?slugs=a,b,c — minimal public lookup used by the
 * favorites page (client-side favorites are stored as product slugs).
 */
export async function GET(request: NextRequest) {
  try {
    const slugsParam = request.nextUrl.searchParams.get("slugs") ?? "";
    const slugs = slugsParam
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 100);

    if (slugs.length === 0) {
      const products = await getProducts();
      return NextResponse.json({ products: products.slice(0, 60) });
    }

    const found = await Promise.all(slugs.map((slug) => getProductBySlug(slug)));
    const products = found.filter(
      (p): p is NonNullable<typeof p> => Boolean(p && p.publicationStatus === "published")
    );
    return NextResponse.json({ products });
  } catch (error) {
    console.error("[api/catalog/products] failed:", error);
    return NextResponse.json({ error: "Lookup failed" }, { status: 500 });
  }
}