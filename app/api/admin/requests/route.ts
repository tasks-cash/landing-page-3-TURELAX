import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { QuoteRequest } from "@/lib/models/QuoteRequest";
import { Contact } from "@/lib/models/Contact";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";

/**
 * GET /api/admin/requests — customer requests (quotation, custom, wholesale,
 * product inquiries) plus contact form messages, for the admin Requests view.
 */
export async function GET(req: NextRequest) {
  try {
    requireAdminFromRequest(req);
    await connectDB();

    const status = req.nextUrl.searchParams.get("status");
    const type = req.nextUrl.searchParams.get("type");

    const requestQuery: Record<string, unknown> = {};
    if (status && status !== "all") requestQuery.status = status;
    if (type && type !== "all") requestQuery.type = type;

    const [requests, contacts] = await Promise.all([
      QuoteRequest.find(requestQuery).sort({ createdAt: -1 }).limit(200).lean(),
      type === "all" || !type
        ? Contact.find(status === "all" || !status ? {} : { status: status.toLowerCase() })
            .sort({ createdAt: -1 })
            .limit(100)
            .lean()
        : Promise.resolve([]),
    ]);

    return NextResponse.json({
      requests: requests.map((r) => {
        const doc = r as Record<string, unknown>;
        return {
          id: String(doc._id),
          kind: "request" as const,
          type: String(doc.type ?? "quote"),
          status: String(doc.status ?? "NEW"),
          name: String(doc.name ?? ""),
          email: String(doc.email ?? ""),
          phone: String(doc.phone ?? ""),
          company: String(doc.company ?? ""),
          category: String(doc.category ?? ""),
          productRef: String(doc.productRef ?? ""),
          quantity: String(doc.quantity ?? ""),
          dimensions: String(doc.dimensions ?? ""),
          materials: String(doc.materials ?? ""),
          colorFinish: String(doc.colorFinish ?? ""),
          destination: String(doc.destination ?? ""),
          requirements: String(doc.requirements ?? ""),
          source: String(doc.source ?? ""),
          internalNote: String(doc.internalNote ?? ""),
          createdAt: doc.createdAt ?? null,
        };
      }),
      contacts: contacts.map((c) => {
        const doc = c as Record<string, unknown>;
        return {
          id: String(doc._id),
          kind: "contact" as const,
          type: "contact",
          status: String(doc.status ?? "new").toUpperCase(),
          name: String(doc.name ?? ""),
          email: String(doc.email ?? ""),
          phone: String(doc.phone ?? ""),
          company: String(doc.company ?? ""),
          category: "",
          productRef: "",
          quantity: "",
          dimensions: "",
          materials: "",
          colorFinish: "",
          destination: "",
          requirements: String(doc.message ?? ""),
          source: String(doc.subject ?? "contact"),
          internalNote: String(doc.internalNote ?? ""),
          createdAt: doc.createdAt ?? null,
        };
      }),
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}