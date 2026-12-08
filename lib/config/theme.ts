/**
 * TURELAX theme tokens — Luxury European Editorial Commerce.
 *
 * These values drive `app/globals.css` (CSS custom properties + Tailwind
 * theme). Change colours/fonts here and in globals.css `@theme` block.
 * Typography: Cormorant Garamond (editorial headings) + Manrope (body/UI).
 */

export const theme = {
  colors: {
    primary: "#171717", // ink — headings & strong text
    background: "#F8F7F4", // paper — page background
    secondary: "#BFA17B", // sand — refined accent
    accent: "#354A40", // forest — actions / highlights
    white: "#FFFFFF",
    mutedBackground: "#EEECE6", // cream — soft sections
    mutedText: "#6D706A", // muted copy
  },
  fonts: {
    display: "var(--font-cormorant), Georgia, 'Times New Roman', serif",
    sans: "var(--font-manrope), system-ui, -apple-system, sans-serif",
  },
  radius: {
    subtle: "2px",
    card: "4px",
    button: "2px",
  },
} as const;

export type Theme = typeof theme;
