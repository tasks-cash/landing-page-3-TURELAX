import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { ReadyMadeStoreInquiry } from "@/lib/models/ReadyMadeStoreInquiry";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { serializeReadyMadeStoreInquiry } from "@/lib/serializers/ready-made-stores";

export async function GET(req: NextRequest) {
  try {
    requireAdminFromRequest(req);
    await connectDB();

    const status = req.nextUrl.searchParams.get("status");
    const query = status && status !== "all" ? { status } : {};

    const inquiries = await ReadyMadeStoreInquiry.find(query)
      .sort({ createdAt: -1 })
      .limit(300)
      .lean();

    return NextResponse.json({
      inquiries: inquiries.map((i) => serializeReadyMadeStoreInquiry(i)),
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}

export async function PATCH(req: NextRequest) {
  try {
    requireAdminFromRequest(req);
    await connectDB();

    const body = await req.json();
    const id = body.id;
    const status = body.status;

    if (!id || !status) {
      return NextResponse.json({ error: "id and status are required." }, { status: 400 });
    }

    const inquiry = await ReadyMadeStoreInquiry.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).lean();

    if (!inquiry) {
      return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
    }

    return NextResponse.json({ inquiry: serializeReadyMadeStoreInquiry(inquiry) });
  } catch (error) {
    return authErrorResponse(error);
  }
}
