import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { ReadyMadeStore } from "@/lib/models/ReadyMadeStore";
import {
  storeCatalog,
  filterStoreCatalog,
  matchesPriceRange,
  type PriceRangeFilter,
  type StoreStatus,
} from "@/lib/data/ready-made-stores-catalog";
import { serializeReadyMadeStore, type SerializedReadyMadeStore } from "@/lib/serializers/ready-made-stores";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const category = searchParams.get("category");
    const featured = searchParams.get("featured");
    const status = searchParams.get("status") as "all" | StoreStatus | null;
    const priceRange = (searchParams.get("priceRange") ?? "all") as PriceRangeFilter;
    const search = searchParams.get("search")?.trim();

    try {
      await connectDB();
      const dbCount = await ReadyMadeStore.countDocuments();
      if (dbCount > 0) {
        const query: Record<string, unknown> = {};
        if (category && category !== "All") query.category = category;
        if (featured === "true") query.featured = true;
        if (status && status !== "all") {
          query.status = status === "available" ? "ready_to_sell" : status;
        } else {
          query.status = { $in: ["ready_to_sell", "coming_soon"] };
        }

        let docs = await ReadyMadeStore.find(query)
          .sort({ featured: -1, sortOrder: 1, createdAt: -1 })
          .lean();

        if (search) {
          const q = search.toLowerCase();
          docs = docs.filter(
            (s) =>
              s.title.toLowerCase().includes(q) ||
              s.description.toLowerCase().includes(q) ||
              s.category.toLowerCase().includes(q) ||
              (s.technologies ?? []).some((t: string) => t.toLowerCase().includes(q))
          );
        }

        if (priceRange !== "all") {
          docs = docs.filter((s) => matchesPriceRange(s.price ?? 0, priceRange));
        }

        const dbStores: SerializedReadyMadeStore[] = docs.map((d) => serializeReadyMadeStore(d));
        return NextResponse.json({
          stores: dbStores,
          total: dbStores.length,
          source: "database",
        });
      }
    } catch {
      // fall through to static catalog
    }

    const catalogResult = filterStoreCatalog({
      search,
      category: category ?? undefined,
      priceRange,
      status: status ?? "all",
      featuredOnly: featured === "true",
    }).map((s) => serializeReadyMadeStore(s));

    return NextResponse.json({
      stores: catalogResult,
      total: catalogResult.length,
      source: "catalog",
    });
  } catch (error) {
    console.error("GET ready-made-stores error:", error);
    return NextResponse.json({ error: "Unable to load stores." }, { status: 500 });
  }
}
