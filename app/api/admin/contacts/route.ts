import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Contact } from "@/lib/models/Contact";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";

export async function GET(req: NextRequest) {
  try {
    requireAdminFromRequest(req);
    await connectDB();

    const status = req.nextUrl.searchParams.get("status");
    const channel = req.nextUrl.searchParams.get("channel");
    const query: Record<string, unknown> = status && status !== "all" ? { status } : {};
    if (channel && channel !== "all") query.preferredContact = channel;

    const messages = await Contact.find(query).sort({ createdAt: -1 }).limit(200).lean();

    return NextResponse.json({
      messages: messages.map((m) => {
        const rec = m as typeof m & {
          preferredContact?: string;
          whatsappNumber?: string;
          dialingCode?: string;
          whatsappAvailable?: boolean;
          lastWhatsappInteractionAt?: Date;
          internalNote?: string;
          communicationEvents?: Array<Record<string, unknown>>;
          isSimulated?: boolean;
          country?: string;
          source?: string;
        };
        return {
          id: m._id.toString(),
          name: m.name,
          email: m.email,
          phone: m.phone || "",
          subject: m.subject || m.projectType || "General Inquiry",
          message: m.message,
          company: m.company || "",
          status: m.status,
          createdAt: m.createdAt,
          updatedAt: m.updatedAt,
          /** Simulated-dataset marker + context fields (internal metadata). */
          isSimulated: Boolean(rec.isSimulated),
          country: rec.country || "",
          source: rec.source || "",
          /** WhatsApp / communication channel data. */
          preferredContact: rec.preferredContact || "email",
          whatsappNumber: rec.whatsappNumber || "",
          dialingCode: rec.dialingCode || "",
          whatsappAvailable: Boolean(rec.whatsappAvailable && rec.whatsappNumber),
          lastWhatsappInteractionAt: rec.lastWhatsappInteractionAt || null,
          internalNote: rec.internalNote || "",
          communicationEvents: (rec.communicationEvents || []).map((e: Record<string, unknown>) => ({
            type: e.type,
            at: e.at,
            by: e.by || "",
            note: e.note || "",
            simulated: Boolean(e.simulated),
          })),
        };
      }),
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}
