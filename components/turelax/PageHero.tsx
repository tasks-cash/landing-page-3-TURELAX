import type { ReactNode } from "react";

/**
 * Editorial page hero — large title over a muted material image, used by
 * catalogue, category, collection and information pages.
 */
export default function PageHero({
  eyebrow,
  title,
  intro,
  image,
  meta,
  children,
  height = "md",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  image?: string;
  meta?: ReactNode;
  children?: ReactNode;
  height?: "sm" | "md" | "lg";
}) {
  const heights = {
    sm: "min-h-[36vh]",
    md: "min-h-[52vh]",
    lg: "min-h-[68vh]",
  } as const;

  return (
    <section className={`relative flex items-end overflow-hidden ${heights[height]}`}>
      {image ? (
        <>
          <img src={image} alt="" className="tx-img absolute inset-0" />
          <div className="tx-overlay-hero" />
        </>
      ) : (
        <div className="absolute inset-0 bg-cream" />
      )}
      <div
        className={`tx-container relative w-full pt-24 pb-14 ${
          image ? "text-white" : "text-ink"
        }`}
      >
        {eyebrow && (
          <p className={`tx-eyebrow ${image ? "!text-white/80" : ""}`}>{eyebrow}</p>
        )}
        <h1 className={`tx-display tx-h1 mt-5 max-w-4xl ${image ? "!text-white" : ""}`}>
          {title}
        </h1>
        {intro && (
          <p className={`tx-lead mt-6 max-w-2xl ${image ? "!text-white/85" : ""}`}>{intro}</p>
        )}
        {meta && <div className="mt-7">{meta}</div>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}