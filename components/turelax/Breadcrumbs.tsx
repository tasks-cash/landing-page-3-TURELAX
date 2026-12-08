import Link from "next/link";

export interface Crumb {
  href?: string;
  label: string;
}

/** Simple breadcrumb trail for catalogue pages. */
export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Fil d'Ariane" className="tx-container pt-28 pb-2">
      <ol className="flex flex-wrap items-center gap-2 text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
        {items.map((item, i) => (
          <li key={`${item.label}-${i}`} className="flex items-center gap-2">
            {i > 0 && <span className="text-sand">/</span>}
            {item.href ? (
              <Link href={item.href} className="transition-colors hover:text-ink">
                {item.label}
              </Link>
            ) : (
              <span className="text-ink">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}