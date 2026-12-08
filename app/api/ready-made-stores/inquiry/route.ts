import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { ReadyMadeStoreInquiry } from "@/lib/models/ReadyMadeStoreInquiry";
import { ReadyMadeStore } from "@/lib/models/ReadyMadeStore";
import { getStoreBySlug } from "@/lib/data/ready-made-stores-catalog";
import { isNonEmptyString, validateEmail } from "@/lib/api/validate";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = isNonEmptyString(body.name) ? body.name.trim() : null;
    const email = validateEmail(body.email);
    const message = isNonEmptyString(body.message) ? body.message.trim() : null;
    const storeSlug = isNonEmptyString(body.storeSlug) ? body.storeSlug.trim() : null;
    const phone = isNonEmptyString(body.phone) ? body.phone.trim() : "";
    const telegram = isNonEmptyString(body.telegram) ? body.telegram.trim() : "";

    if (!name || !email || !message || !storeSlug) {
      return NextResponse.json(
        { error: "Name, email, store, and message are required." },
        { status: 400 }
      );
    }

    let storeTitle = isNonEmptyString(body.storeTitle) ? body.storeTitle.trim() : "";

    await connectDB();

    if (!storeTitle) {
      const dbStore = await ReadyMadeStore.findOne({ slug: storeSlug }).lean();
      storeTitle = dbStore?.title ?? getStoreBySlug(storeSlug)?.title ?? storeSlug;
    }

    const inquiry = await ReadyMadeStoreInquiry.create({
      name,
      email,
      phone,
      telegram,
      storeSlug,
      storeTitle,
      message,
      status: "new",
    });

    return NextResponse.json({
      success: true,
      message: "Thank you! Our team will contact you with pricing and details shortly.",
      id: inquiry._id.toString(),
    });
  } catch (error) {
    console.error("Store inquiry error:", error);
    return NextResponse.json({ error: "Unable to submit inquiry. Please try again." }, { status: 500 });
  }
}
