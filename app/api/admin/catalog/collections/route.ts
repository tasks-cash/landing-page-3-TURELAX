import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Collection } from "@/lib/models/Collection";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { collectionPayload } from "@/lib/api/catalog-payloads";
import { mapCollection } from "@/lib/catalog/queries";

/** GET /api/admin/catalog/collections */
export async function GET(req: NextRequest) {
  try {
    requireAdminFromRequest(req);
    await connectDB();
    const collections = await Collection.find().sort({ displayOrder: 1 }).lean();
    return NextResponse.json({
      collections: collections.map((c) => mapCollection(c as Record<string, unknown>)),
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}

/** POST /api/admin/catalog/collections */
export async function POST(req: NextRequest) {
  try {
    requireAdminFromRequest(req);
    await connectDB();
    const body = await req.json();
    const payload = collectionPayload(body);
    if (!payload.slug || !payload.name.fr) {
      return NextResponse.json({ error: "slug and name.fr are required" }, { status: 400 });
    }
    const existing = await Collection.findOne({ slug: payload.slug }).lean();
    if (existing) {
      return NextResponse.json({ error: "A collection with this slug already exists" }, { status: 409 });
    }
    const created = await Collection.create(payload);
    return NextResponse.json({ success: true, id: String(created._id) });
  } catch (error) {
    return authErrorResponse(error);
  }
}