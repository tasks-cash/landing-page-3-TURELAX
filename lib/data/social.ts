import { company as config } from "@/lib/config/company";
import { socialLinks as socialConfig, activeSocialLinks } from "@/lib/config/social";

/**
 * Global social & contact channel links — TURELAX.
 *
 * Social profiles stay empty/disabled until official TURELAX accounts are
 * configured in `lib/config/social.ts` — never invent profiles, and never
 * treat the telephone number as a WhatsApp account.
 */

const enabled = activeSocialLinks(socialConfig);
const urlOf = (platform: keyof typeof socialConfig): string =>
  socialConfig[platform].enabled && socialConfig[platform].url ? String(socialConfig[platform].url) : "";

export const social = {
  whatsapp: urlOf("whatsapp"),
  telegram: urlOf("telegram"),
  telegramAdmin: urlOf("telegram"),
  telegramSupport: urlOf("telegram"),
  telegramSupportHandle: "",
  facebook: "",
  instagram: urlOf("instagram"),
  youtube: urlOf("youtube"),
  linkedin: "",
  twitter: urlOf("x"),
  email: config.email,
  phone: config.phone,
} as const;

export const whatsappMessage =
  "Bonjour, je souhaite échanger avec TURELAX au sujet d'un produit.";

export function getWhatsAppUrl(message = whatsappMessage) {
  const wa = urlOf("whatsapp");
  if (!wa) return "";
  if (wa.includes("wa.me")) return wa;
  const num = wa.replace(/[^0-9]/g, "");
  if (!num || num.length < 8) return "";
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}

export function getTelegramUrl(handle: "admin" | "support" = "admin") {
  return handle === "support" ? social.telegramSupport : social.telegramAdmin;
}

export function getEmailUrl(subject = "Demande d'information") {
  return `mailto:${config.email}?subject=${encodeURIComponent(subject)}`;
}

export function getSupportEmailUrl(subject = "Demande d'assistance") {
  return `mailto:${config.supportEmail}?subject=${encodeURIComponent(subject)}`;
}

export function getPhoneUrl() {
  return `tel:${config.phone}`;
}

export type SocialLinkItem = { href: string; label: string; external: boolean };

/** Social channels that are actually configured (non-empty) only. */
export const configuredSocialLinks: SocialLinkItem[] = (
  [
    ...enabled.map((l) => ({
      href: l.url ?? "",
      label: l.label,
      external: true,
    })),
    { href: getEmailUrl(), label: "Email", external: false },
    { href: getPhoneUrl(), label: "Téléphone", external: false },
  ] as SocialLinkItem[]
).filter((item) => Boolean(item.href));

export const socialLinks = configuredSocialLinks;