import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { User } from "@/lib/models/User";
import { QuoteRequest } from "@/lib/models/QuoteRequest";
import { requireClientSession } from "@/lib/auth/require-client";
import { authErrorResponse } from "@/lib/auth/require-admin";

/**
 * GET /api/client/requests — the logged-in customer's requests
 * (quote, custom, wholesale, product inquiries), matched by account email.
 */
export async function GET() {
  try {
    const session = await requireClientSession();
    await connectDB();
    const user = await User.findById(session.sub).select("email").lean();
    const email = (user as { email?: string } | null)?.email ?? "";
    if (!email) return NextResponse.json({ requests: [] });

    const requests = await QuoteRequest.find({ email: email.toLowerCase() })
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();

    return NextResponse.json({
      requests: requests.map((r) => {
        const doc = r as Record<string, unknown>;
        return {
          id: String(doc._id),
          type: String(doc.type ?? "quote"),
          status: String(doc.status ?? "NEW"),
          productRef: String(doc.productRef ?? ""),
          productName: String(doc.productName ?? ""),
          category: String(doc.category ?? ""),
          quantity: String(doc.quantity ?? ""),
          requirements: String(doc.requirements ?? ""),
          createdAt: doc.createdAt ?? null,
        };
      }),
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}