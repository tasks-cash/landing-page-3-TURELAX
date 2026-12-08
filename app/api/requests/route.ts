import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { QuoteRequest } from "@/lib/models/QuoteRequest";
import { isNonEmptyString, validateEmail } from "@/lib/api/validate";

const REQUEST_TYPES = ["quote", "custom", "wholesale", "product_inquiry"];

/**
 * POST /api/requests — persist a customer request (quotation, custom product,
 * wholesale or product inquiry). Public endpoint, used by the TURELAX forms.
 * Only reports success after the document has actually been saved.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const name = isNonEmptyString(body.name) ? body.name.trim() : null;
    const email = validateEmail(body.email);
    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and a valid email are required" },
        { status: 400 }
      );
    }

    const type = REQUEST_TYPES.includes(body.type) ? body.type : "quote";
    const clean = (v: unknown) => (isNonEmptyString(v) ? v.trim().slice(0, 2000) : "");

    await connectDB();
    const saved = await QuoteRequest.create({
      type,
      status: "NEW",
      name,
      email,
      phone: clean(body.phone),
      company: clean(body.company),
      category: clean(body.category),
      productRef: clean(body.productRef),
      productName: clean(body.productName),
      quantity: clean(body.quantity),
      dimensions: clean(body.dimensions),
      materials: clean(body.materials),
      colorFinish: clean(body.colorFinish),
      destination: clean(body.destination),
      requirements: clean(body.requirements),
      source: clean(body.source),
      locale: clean(body.locale) || "fr",
    });

    return NextResponse.json({
      success: true,
      id: saved._id.toString(),
      message: "Request saved",
    });
  } catch (error) {
    console.error("[api/requests] save failed:", error);
    return NextResponse.json({ error: "Unable to save the request" }, { status: 500 });
  }
}