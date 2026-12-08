import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { ReadyMadeStore } from "@/lib/models/ReadyMadeStore";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { serializeReadyMadeStore } from "@/lib/serializers/ready-made-stores";
import { isNonEmptyString } from "@/lib/api/validate";

export async function GET(req: NextRequest) {
  try {
    requireAdminFromRequest(req);
    await connectDB();

    const category = req.nextUrl.searchParams.get("category");
    const query = category && category !== "all" ? { category } : {};

    const stores = await ReadyMadeStore.find(query)
      .sort({ featured: -1, sortOrder: 1, createdAt: -1 })
      .lean();

    return NextResponse.json({
      stores: stores.map((s) => serializeReadyMadeStore(s)),
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}

export async function POST(req: NextRequest) {
  try {
    requireAdminFromRequest(req);
    await connectDB();

    const body = await req.json();
    const title = isNonEmptyString(body.title) ? body.title.trim() : null;
    const slug = isNonEmptyString(body.slug) ? body.slug.trim() : null;
    const category = isNonEmptyString(body.category) ? body.category.trim() : null;
    const description = isNonEmptyString(body.description) ? body.description.trim() : null;
    const image = isNonEmptyString(body.image) ? body.image.trim() : null;

    if (!title || !slug || !category || !description || !image) {
      return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
    }

    const store = await ReadyMadeStore.create({
      title,
      slug,
      category,
      description,
      image,
      gallery: body.gallery ?? [],
      features: body.features ?? [],
      includedPages: body.includedPages ?? [],
      technologies: body.technologies ?? [],
      deliveryTime: body.deliveryTime ?? "3–7 business days",
      customizationOptions: body.customizationOptions ?? [],
      status: body.status ?? "ready_to_sell",
      priceLabel: body.priceLabel ?? "Contact for price",
      featured: Boolean(body.featured),
      sortOrder: Number(body.sortOrder) || 0,
    });

    return NextResponse.json({ store: serializeReadyMadeStore(store) }, { status: 201 });
  } catch (error) {
    return authErrorResponse(error);
  }
}
