import Link from "next/link";
import { company } from "@/lib/data/company";

export const LOGO_SRC = "/logo.svg";

/**
 * TURELAX typographic wordmark + monogram.
 * Replaceable: swap the monogram for an official logo file at `/logo.svg`
 * (see docs/TURELAX_V1_REPORT.md — "How to change the logo").
 */
export function SanaMonogram({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="4" fill="#171717" />
      <rect x="6" y="6" width="52" height="52" rx="2" stroke="#BFA17B" strokeWidth="1" fill="none" />
      <text
        x="32"
        y="43"
        textAnchor="middle"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="32"
        fontWeight="500"
        letterSpacing="1"
        fill="#F8F7F4"
      >
        T
      </text>
    </svg>
  );
}

type CompanyLogoProps = {
  showText?: boolean;
  variant?: "default" | "compact" | "footer" | "auth";
  className?: string;
  /** Override the text colour (e.g. on dark backgrounds). */
  tone?: "ink" | "paper";
};

export default function CompanyLogo({
  showText = true,
  variant = "default",
  className = "",
  tone = "ink",
}: CompanyLogoProps) {
  const sizes = {
    compact: 30,
    footer: 38,
    auth: 38,
    default: 34,
  } as const;

  const img =
    sizes[variant === "footer" || variant === "auth" ? variant : variant === "compact" ? "compact" : "default"];

  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-3 ${className}`}
      aria-label={`${company.name} — Accueil`}
    >
      <span className="relative flex shrink-0 items-center justify-center overflow-hidden rounded-sm transition-transform group-hover:scale-[1.03]">
        <SanaMonogram size={img} />
      </span>
      {showText && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-semibold tracking-[0.28em] ${
              variant === "compact" ? "text-sm" : "text-base md:text-lg"
            } ${tone === "paper" ? "text-white" : "text-ink"}`}
          >
            TURELAX
          </span>
          {variant !== "compact" && (
            <span
              className={`mt-1 text-[9px] font-medium uppercase tracking-[0.22em] ${
                tone === "paper" ? "text-white/70" : "text-muted"
              }`}
            >
              {company.tagline}
            </span>
          )}
        </span>
      )}
    </Link>
  );
}