import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Contact } from "@/lib/models/Contact";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { parseJsonBody, isNonEmptyString } from "@/lib/api/validate";
import { badRequest, notFound } from "@/lib/api/errors";

type RouteContext = { params: Promise<{ id: string }> };

const EVENT_TYPES = [
  "contact_form_submitted",
  "whatsapp_requested",
  "admin_opened_whatsapp",
  "whatsapp_incoming",
  "whatsapp_outgoing",
  "customer_replied",
] as const;

/**
 * POST /api/admin/contacts/[id]/events — record a REAL communication event.
 *
 * Used e.g. to log "admin_opened_whatsapp" when an administrator opens a
 * WhatsApp chat. Opening a chat is never recorded as a sent/delivered
 * message. Events belonging to simulated contacts are labelled simulated.
 */
export async function POST(req: NextRequest, context: RouteContext) {
  try {
    const session = requireAdminFromRequest(req);
    await connectDB();
    const { id } = await context.params;

    const body = await parseJsonBody<Record<string, unknown>>(req);
    if (!body) return badRequest("Invalid request body");

    const type = isNonEmptyString(body.type) ? body.type.trim() : "";
    if (!(EVENT_TYPES as readonly string[]).includes(type)) return badRequest("Invalid event type");

    const contact = await Contact.findById(id);
    if (!contact) return notFound("Contact not found");

    // Simulated contacts can never accumulate fabricated delivery evidence.
    if (
      contact.isSimulated === true &&
      ["whatsapp_outgoing", "whatsapp_incoming", "customer_replied"].includes(type)
    ) {
      return badRequest("Delivery events cannot be recorded for simulated contacts");
    }

    contact.communicationEvents.push({
      type,
      at: new Date(),
      by: session.name || "Admin",
      note: isNonEmptyString(body.note) ? body.note.trim().slice(0, 300) : "",
      simulated: contact.isSimulated === true,
    } as never);

    // A verified real WhatsApp interaction updates the last-interaction date.
    if (type === "whatsapp_incoming" || type === "whatsapp_outgoing") {
      contact.lastWhatsappInteractionAt = new Date();
    }

    await contact.save();
    return NextResponse.json({ ok: true, events: contact.communicationEvents });
  } catch (error) {
    return authErrorResponse(error);
  }
}