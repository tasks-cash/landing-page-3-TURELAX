import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { ReadyMadeStore } from "@/lib/models/ReadyMadeStore";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { serializeReadyMadeStore } from "@/lib/serializers/ready-made-stores";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(req: NextRequest, context: RouteContext) {
  try {
    requireAdminFromRequest(req);
    await connectDB();
    const { id } = await context.params;
    const store = await ReadyMadeStore.findById(id).lean();
    if (!store) {
      return NextResponse.json({ error: "Store not found." }, { status: 404 });
    }
    return NextResponse.json({ store: serializeReadyMadeStore(store) });
  } catch (error) {
    return authErrorResponse(error);
  }
}

export async function PATCH(req: NextRequest, context: RouteContext) {
  try {
    requireAdminFromRequest(req);
    await connectDB();
    const { id } = await context.params;
    const body = await req.json();

    const allowed = [
      "title", "slug", "category", "description", "image", "gallery",
      "features", "includedPages", "technologies", "deliveryTime",
      "customizationOptions", "status", "priceLabel", "featured", "sortOrder",
    ] as const;

    const updates: Record<string, unknown> = {};
    for (const key of allowed) {
      if (body[key] !== undefined) updates[key] = body[key];
    }

    const store = await ReadyMadeStore.findByIdAndUpdate(id, updates, { new: true }).lean();
    if (!store) {
      return NextResponse.json({ error: "Store not found." }, { status: 404 });
    }
    return NextResponse.json({ store: serializeReadyMadeStore(store) });
  } catch (error) {
    return authErrorResponse(error);
  }
}

export async function DELETE(req: NextRequest, context: RouteContext) {
  try {
    requireAdminFromRequest(req);
    await connectDB();
    const { id } = await context.params;
    const store = await ReadyMadeStore.findByIdAndDelete(id);
    if (!store) {
      return NextResponse.json({ error: "Store not found." }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    return authErrorResponse(error);
  }
}
