/**
 * Feature availability — server-side commercial restrictions.
 *
 * Paid digital capabilities are commercial-launch blockers until the owner
 * confirms compatibility with the registered business activity (APE 46.90Z)
 * and obtains payment-provider confirmation. They stay FALSE here and must
 * not be enabled from ordinary admin configuration.
 */

export const features = {
  // Core commerce (V1)
  PRODUCT_CATALOG_ENABLED: true,
  QUOTATIONS_ENABLED: true, // quote requests only — no live checkout
  CUSTOMIZATION_ENABLED: true,
  WHOLESALE_ENABLED: true,
  FAVORITES_ENABLED: true,

  // Checkout / payments — intentionally OFF in V1 (out of scope)
  LIVE_CHECKOUT_ENABLED: false,
  ONLINE_PAYMENTS_ENABLED: false,

  // Unconfirmed paid digital capabilities — protected commercial restrictions
  DIGITAL_SALES_ENABLED: false,
  PAID_MEMBERSHIPS_ENABLED: false,
  DIGITAL_LICENSE_SALES_ENABLED: false,
  STANDALONE_DESIGN_SERVICES_ENABLED: false,

  // Future business modes (presentation-only, no billing)
  EXCLUSIVE_COLLECTIONS_PREVIEW_ENABLED: true,
  MEMBERSHIP_PREVIEW_ENABLED: true,
} as const;

export type FeatureName = keyof typeof features;

/** Non-protected flags an admin may toggle (protected ones always stay false). */
export const PROTECTED_FEATURES: FeatureName[] = [
  "LIVE_CHECKOUT_ENABLED",
  "ONLINE_PAYMENTS_ENABLED",
  "DIGITAL_SALES_ENABLED",
  "PAID_MEMBERSHIPS_ENABLED",
  "DIGITAL_LICENSE_SALES_ENABLED",
  "STANDALONE_DESIGN_SERVICES_ENABLED",
];
