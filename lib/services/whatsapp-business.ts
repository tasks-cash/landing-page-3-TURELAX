/**
 * WhatsApp Business Platform API integration (Mode B) — OPTIONAL.
 *
 * This integration stays inactive until an authorized WhatsApp Business
 * account is connected and credentials are configured via environment:
 *
 *   WHATSAPP_BUSINESS_TOKEN    — permanent access token
 *   WHATSAPP_PHONE_NUMBER_ID   — the business phone number id
 *   WHATSAPP_VERIFY_TOKEN      — webhook verification token (chosen by you)
 *   WHATSAPP_API_BASE          — optional Graph API base URL
 *
 * NEVER simulate successful delivery: when the API is not configured every
 * call returns an explicit error and no delivery event is recorded.
 */

export type WhatsAppConfig = {
  token: string;
  phoneNumberId: string;
  verifyToken: string;
  apiBase: string;
};

export function getWhatsAppConfig(): WhatsAppConfig | null {
  const token = process.env.WHATSAPP_BUSINESS_TOKEN || "";
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID || "";
  const verifyToken = process.env.WHATSAPP_VERIFY_TOKEN || "";
  if (!token || !phoneNumberId) return null;
  return {
    token,
    phoneNumberId,
    verifyToken,
    apiBase: process.env.WHATSAPP_API_BASE || "https://graph.facebook.com/v20.0",
  };
}

export function isWhatsAppConfigured(): boolean {
  return getWhatsAppConfig() !== null;
}

export type WhatsAppSendResult =
  | { ok: true; messageId: string; timestamp: string }
  | { ok: false; error: string };

/**
 * Send a real templated/text message through the WhatsApp Business API.
 * Returns an explicit error when the integration is not configured — the
 * caller must NOT record any delivery event in that case.
 */
export async function sendWhatsAppMessage(toE164: string, body: string): Promise<WhatsAppSendResult> {
  const cfg = getWhatsAppConfig();
  if (!cfg) return { ok: false, error: "WhatsApp Business API is not configured" };
  const to = toE164.replace(/[^\d]/g, "");
  if (!to) return { ok: false, error: "Invalid recipient number" };

  try {
    const res = await fetch(`${cfg.apiBase}/${cfg.phoneNumberId}/messages`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${cfg.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to,
        type: "text",
        text: { body },
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { ok: false, error: (data as { error?: { message?: string } }).error?.message || `WhatsApp API error ${res.status}` };
    }
    const msg = (data as { messages?: Array<{ id?: string; timestamp?: string }> }).messages?.[0];
    return {
      ok: true,
      messageId: msg?.id || "",
      timestamp: msg?.timestamp ? new Date(Number(msg.timestamp) * 1000).toISOString() : new Date().toISOString(),
    };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "WhatsApp API request failed" };
  }
}

/** Webhook verification handshake (GET). */
export function verifyWebhook(mode: string | null, token: string | null, challenge: string | null): string | null {
  const cfg = getWhatsAppConfig();
  if (!cfg || !cfg.verifyToken) return null;
  if (mode === "subscribe" && token === cfg.verifyToken) return challenge;
  return null;
}

export type WhatsAppIncomingMessage = {
  from: string; // E.164 digits
  messageId: string;
  timestamp: Date;
  text: string;
  type: string;
};

/**
 * Parse an incoming webhook payload into normalized messages + status updates.
 * Only real webhook data is parsed — nothing here fabricates activity.
 */
export function parseWebhookPayload(payload: unknown): {
  incoming: WhatsAppIncomingMessage[];
  statuses: Array<{ messageId: string; status: string; timestamp: Date; recipient: string }>;
} {
  const incoming: WhatsAppIncomingMessage[] = [];
  const statuses: Array<{ messageId: string; status: string; timestamp: Date; recipient: string }> = [];
  const entries = (payload as { entry?: Array<{ changes?: Array<{ value?: Record<string, unknown> }> }> }).entry || [];

  for (const entry of entries) {
    for (const change of entry.changes || []) {
      const value = change.value || {};
      for (const m of (value.messages as Array<Record<string, unknown>> | undefined) || []) {
        const textBody = (m.text as { body?: string } | undefined)?.body || "";
        const ts = Number(m.timestamp || 0);
        incoming.push({
          from: String(m.from || ""),
          messageId: String(m.id || ""),
          timestamp: ts ? new Date(ts * 1000) : new Date(),
          text: textBody,
          type: String(m.type || "text"),
        });
      }
      for (const s of (value.statuses as Array<Record<string, unknown>> | undefined) || []) {
        const ts = Number(s.timestamp || 0);
        statuses.push({
          messageId: String(s.id || ""),
          status: String(s.status || ""),
          timestamp: ts ? new Date(ts * 1000) : new Date(),
          recipient: String(s.recipient_id || ""),
        });
      }
    }
  }
  return { incoming, statuses };
}