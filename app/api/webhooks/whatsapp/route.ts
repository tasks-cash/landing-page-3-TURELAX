import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Contact } from "@/lib/models/Contact";
import { verifyWebhook, parseWebhookPayload, getWhatsAppConfig } from "@/lib/services/whatsapp-business";

/**
 * WhatsApp Business Platform webhook (Mode B — OPTIONAL).
 *
 * Inactive until an authorized WhatsApp Business account is connected and
 * WHATSAPP_* credentials are configured. Incoming webhook data is parsed and
 * recorded as real events on the matching contact (by E.164 number). Nothing
 * here fabricates delivery or conversation activity.
 */

export async function GET(req: NextRequest) {
  const mode = req.nextUrl.searchParams.get("hub.mode");
  const token = req.nextUrl.searchParams.get("hub.verify_token");
  const challenge = req.nextUrl.searchParams.get("hub.challenge");
  const verified = verifyWebhook(mode, token, challenge);
  if (verified === null) {
    return NextResponse.json({ error: "Webhook verification failed" }, { status: 403 });
  }
  return new NextResponse(verified, { status: 200 });
}

export async function POST(req: NextRequest) {
  if (!getWhatsAppConfig()) {
    // Not configured — acknowledge without processing (no simulated activity).
    return NextResponse.json({ ok: true, configured: false });
  }

  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const { incoming, statuses } = parseWebhookPayload(payload);

  try {
    await connectDB();
    for (const msg of incoming) {
      const digits = msg.from.replace(/[^\d]/g, "");
      const contact = await Contact.findOne({ whatsappNumber: new RegExp(`${digits}$`) });
      if (!contact) continue;
      contact.communicationEvents.push({
        type: msg.text ? "whatsapp_incoming" : "customer_replied",
        at: msg.timestamp,
        by: contact.name,
        note: msg.text.slice(0, 300),
        simulated: contact.isSimulated === true,
      } as never);
      contact.lastWhatsappInteractionAt = msg.timestamp;
      await contact.save();
    }
    for (const s of statuses) {
      if (s.status === "sent" || s.status === "delivered" || s.status === "read") {
        const digits = s.recipient.replace(/[^\d]/g, "");
        const contact = await Contact.findOne({ whatsappNumber: new RegExp(`${digits}$`) });
        if (contact) {
          contact.lastWhatsappInteractionAt = s.timestamp;
          await contact.save();
        }
      }
    }
  } catch (e) {
    console.error("[whatsapp webhook]", e);
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }

  return NextResponse.json({ ok: true, configured: true, processed: incoming.length });
}