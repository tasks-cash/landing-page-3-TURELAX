/**
 * WhatsApp helpers — pure, client-safe utilities.
 *
 * Mode A (deep links) uses wa.me links with configurable message templates.
 * Opening a WhatsApp chat NEVER counts as a sent message — delivery events
 * are only recorded by real integrations (see lib/services/whatsapp-business).
 */

export type ContactChannel = "email" | "whatsapp" | "telegram" | "instagram" | "google-meet";

export const CONTACT_CHANNELS: ContactChannel[] = ["email", "whatsapp", "telegram", "instagram", "google-meet"];

export const CHANNEL_LABELS: Record<ContactChannel, string> = {
  email: "Email",
  whatsapp: "WhatsApp",
  telegram: "Telegram",
  instagram: "Instagram",
  "google-meet": "Google Meet",
};

/**
 * Configurable WhatsApp opener templates. Administrators can adjust these
 * without code changes; the placeholders {name} and {company} are filled in
 * at click time.
 */
export const WHATSAPP_TEMPLATES = {
  greeting:
    "Hello {name}, thank you for contacting SANA Digital. I'd be happy to continue our conversation here on WhatsApp.",
  followUp:
    "Hello {name}, following up on your inquiry with SANA Digital. Is now a good time to chat?",
  quotation:
    "Hello {name}, as discussed, here are the details of the SANA Digital proposal for {company}.",
} as const;

export type WhatsAppTemplateKey = keyof typeof WHATSAPP_TEMPLATES;

/** Fill template placeholders. */
export function fillWhatsAppTemplate(template: string, name = "", company = ""): string {
  return template.replace(/\{name\}/g, name).replace(/\{company\}/g, company || "your project");
}

/**
 * Normalize a phone number to E.164 (digits with leading +). Returns null when
 * the input cannot be a valid international number.
 */
export function normalizeE164(input: string): string | null {
  const trimmed = (input || "").trim();
  const digits = trimmed.replace(/[^\d]/g, "");
  if (digits.length < 8 || digits.length > 15) return null;
  return `+${digits}`;
}

/** Build a wa.me deep link. Never used for simulated contacts (UI disables it). */
export function buildWhatsAppLink(e164Number: string, template = WHATSAPP_TEMPLATES.greeting, name = "", company = ""): string {
  const digits = (e164Number || "").replace(/[^\d]/g, "");
  if (!digits) return "";
  const text = fillWhatsAppTemplate(template, name, company);
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

/** Split E.164 into dialing code + national number (best-effort). */
export function splitE164(e164: string): { dialingCode: string; number: string } {
  const digits = (e164 || "").replace(/[^\d]/g, "");
  for (const code of ["1", "44", "33", "49", "34", "39", "31", "32", "30", "351", "353", "41", "43", "46", "48", "45", "61", "1"]) {
    if (digits.startsWith(code) && digits.length > code.length + 5) {
      return { dialingCode: `+${code}`, number: digits.slice(code.length) };
    }
  }
  return { dialingCode: "", number: digits };
}

/** Human label like "+1 555 0100". */
export function formatPhone(e164: string): string {
  const digits = (e164 || "").replace(/[^\d]/g, "");
  if (!digits) return "";
  const { dialingCode, number } = splitE164(`+${digits}`);
  return `${dialingCode} ${number.replace(/(\d{3})(\d{3})(\d{0,4}).*/, "$1 $2 $3").trim()}`.trim();
}