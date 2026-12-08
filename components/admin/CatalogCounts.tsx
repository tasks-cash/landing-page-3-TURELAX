"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";

interface Counts {
  products: number;
  publishedProducts: number;
  categories: number;
  collections: number;
  newContacts: number;
  newRequests: number;
  totalRequests: number;
}

/**
 * TURELAX catalogue overview — real counts from the database
 * (products, published products, categories, collections, new contact
 * requests, quotation requests). No fabricated metrics.
 */
export default function CatalogCounts() {
  const [counts, setCounts] = useState<Counts | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/admin/catalog")
      .then((r) => r.json())
      .then((d) => {
        if (!cancelled && d.counts) setCounts(d.counts);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  if (!counts) {
    return (
      <p className="flex items-center gap-2 text-sm text-slate-400">
        <Loader2 className="h-4 w-4 animate-spin" /> Chargement du catalogue…
      </p>
    );
  }

  const cards: { label: string; value: number; href: string }[] = [
    { label: "Produits", value: counts.products, href: "/admin/products" },
    { label: "Produits publiés", value: counts.publishedProducts, href: "/admin/products" },
    { label: "Catégories", value: counts.categories, href: "/admin/categories" },
    { label: "Collections", value: counts.collections, href: "/admin/collections" },
    { label: "Nouveaux contacts", value: counts.newContacts, href: "/admin/requests" },
    { label: "Demandes de devis", value: counts.totalRequests, href: "/admin/requests" },
  ];

  return (
    <div>
      <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
        Catalogue TURELAX
      </h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-3 xl:grid-cols-6">
        {cards.map((c) => (
          <Link
            key={c.label}
            href={c.href}
            className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 transition hover:border-white/20"
          >
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              {c.label}
            </p>
            <p className="mt-1 text-2xl font-semibold text-slate-100">{c.value}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}