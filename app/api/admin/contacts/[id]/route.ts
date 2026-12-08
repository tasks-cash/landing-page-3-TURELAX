import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Contact } from "@/lib/models/Contact";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(req: NextRequest, context: RouteContext) {
  try {
    requireAdminFromRequest(req);
    const { id } = await context.params;
    const body = await req.json();
    const status = body.status as string | undefined;

    if (!status || !["new", "read", "replied", "archived"].includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    await connectDB();
    const updated = await Contact.findByIdAndUpdate(id, { status }, { new: true }).lean();
    if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });

    return NextResponse.json({ success: true, message: updated });
  } catch (error) {
    return authErrorResponse(error);
  }
}

export async function DELETE(req: NextRequest, context: RouteContext) {
  try {
    requireAdminFromRequest(req);
    const { id } = await context.params;
    await connectDB();
    const updated = await Contact.findByIdAndUpdate(id, { status: "archived" }, { new: true }).lean();
    if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (error) {
    return authErrorResponse(error);
  }
}
