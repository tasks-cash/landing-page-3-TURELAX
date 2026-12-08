/**
 * Social networks — central configuration.
 *
 * All six platforms are prepared but DISABLED with no URL.
 * Icons only appear in the contact area / footer when `enabled: true`
 * AND a real `url` is configured. The phone number is NOT a WhatsApp
 * account and is never presented as one.
 */

export type SocialPlatform =
  | "whatsapp"
  | "x"
  | "telegram"
  | "instagram"
  | "tiktok"
  | "youtube";

export interface SocialEntry {
  platform: SocialPlatform;
  label: string;
  /** Must be a full https URL once enabled. */
  url: string | null;
  enabled: boolean;
}

/**
 * Owner-supplied configuration shape — a map keyed by platform:
 * { whatsapp: { enabled: false, url: null }, ... }
 *
 * The phone number is NOT a WhatsApp account and is never presented as one.
 * Icons only appear when `enabled: true` AND `url` is a real http(s) URL.
 */
export const socialLinks: Record<SocialPlatform, { enabled: boolean; url: string | null }> = {
  whatsapp: { enabled: false, url: null },
  x: { enabled: false, url: null },
  telegram: { enabled: false, url: null },
  instagram: { enabled: false, url: null },
  tiktok: { enabled: false, url: null },
  youtube: { enabled: false, url: null },
};

const LABELS: Record<SocialPlatform, string> = {
  whatsapp: "WhatsApp",
  x: "X",
  telegram: "Telegram",
  instagram: "Instagram",
  tiktok: "TikTok",
  youtube: "YouTube",
};

/** Flat, labeled view of the map (same order as the configuration). */
export function socialLinkList(
  map: Record<SocialPlatform, { enabled: boolean; url: string | null }> = socialLinks
): SocialEntry[] {
  return (Object.keys(map) as SocialPlatform[]).map((platform) => ({
    platform,
    label: LABELS[platform],
    url: map[platform].url,
    enabled: map[platform].enabled,
  }));
}

/** Enabled links with a real URL only — safe to render anywhere. */
export function activeSocialLinks(
  map: Record<SocialPlatform, { enabled: boolean; url: string | null }> = socialLinks
): SocialEntry[] {
  return socialLinkList(map).filter((l) => l.enabled && !!l.url && /^https?:\/\//i.test(l.url));
}
