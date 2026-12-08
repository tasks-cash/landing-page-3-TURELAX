import Link from "next/link";
import type { ReactNode } from "react";

/** Editorial section heading — eyebrow, title, intro, optional action link. */
export default function SectionHeading({
  eyebrow,
  title,
  intro,
  action,
  align = "left",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  action?: { href: string; label: string };
  align?: "left" | "center";
}) {
  return (
    <div
      className={`flex flex-col gap-5 ${
        align === "center" ? "items-center text-center" : "items-start md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={align === "center" ? "max-w-2xl" : "max-w-2xl"}>
        {eyebrow && <p className="tx-eyebrow">{eyebrow}</p>}
        <h2 className="tx-display tx-h2 mt-4">{title}</h2>
        {intro && <p className="tx-lead mt-5">{intro}</p>}
      </div>
      {action && (
        <Link href={action.href} className="tx-link shrink-0">
          {action.label}
        </Link>
      )}
    </div>
  );
}