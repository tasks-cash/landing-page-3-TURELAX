import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { QuoteRequest } from "@/lib/models/QuoteRequest";
import { Contact } from "@/lib/models/Contact";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { isNonEmptyString } from "@/lib/api/validate";

const STATUSES = ["NEW", "IN_REVIEW", "REPLIED", "CLOSED"];

/**
 * PATCH /api/admin/requests/[id] — basic status management (NEW, IN_REVIEW,
 * REPLIED, CLOSED) and an internal note. `kind=contact` updates a Contact.
 */
export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    requireAdminFromRequest(req);
    await connectDB();
    const { id } = await params;
    const body = await req.json();
    const kind = isNonEmptyString(body.kind) ? body.kind : "request";

    const update: Record<string, unknown> = {};
    if (isNonEmptyString(body.status)) {
      const status = body.status.trim().toUpperCase();
      if (!STATUSES.includes(status)) {
        return NextResponse.json({ error: "Invalid status" }, { status: 400 });
      }
      update.status = kind === "contact" ? status.toLowerCase() : status;
      if (status !== "NEW") update.handledAt = new Date();
    }
    if (isNonEmptyString(body.internalNote)) {
      update.internalNote = body.internalNote.trim().slice(0, 4000);
    }

    const Model = kind === "contact" ? Contact : QuoteRequest;
    const updated = await Model.findByIdAndUpdate(id, update, { new: true });
    if (!updated) return NextResponse.json({ error: "Request not found" }, { status: 404 });
    return NextResponse.json({ success: true, id: String(updated._id) });
  } catch (error) {
    return authErrorResponse(error);
  }
}

/** DELETE /api/admin/requests/[id] */
export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    requireAdminFromRequest(req);
    await connectDB();
    const { id } = await params;
    const body = await req.json().catch(() => ({}));
    const kind = isNonEmptyString(body.kind) ? body.kind : "request";
    const Model = kind === "contact" ? Contact : QuoteRequest;
    const deleted = await Model.findByIdAndDelete(id);
    if (!deleted) return NextResponse.json({ error: "Request not found" }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (error) {
    return authErrorResponse(error);
  }
}