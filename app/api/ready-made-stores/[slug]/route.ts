import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { ReadyMadeStore } from "@/lib/models/ReadyMadeStore";
import { getStoreBySlug } from "@/lib/data/ready-made-stores-catalog";
import { serializeReadyMadeStore } from "@/lib/serializers/ready-made-stores";

type RouteContext = { params: Promise<{ slug: string }> };

export async function GET(_request: NextRequest, context: RouteContext) {
  try {
    const { slug } = await context.params;

    try {
      await connectDB();
      const doc = await ReadyMadeStore.findOne({ slug, status: "ready_to_sell" }).lean();
      if (doc) {
        return NextResponse.json({ store: serializeReadyMadeStore(doc), source: "database" });
      }
    } catch {
      // fall through
    }

    const store = getStoreBySlug(slug);
    if (!store) {
      return NextResponse.json({ error: "Store not found." }, { status: 404 });
    }

    return NextResponse.json({ store, source: "catalog" });
  } catch (error) {
    console.error("GET ready-made-store slug error:", error);
    return NextResponse.json({ error: "Unable to load store." }, { status: 500 });
  }
}
