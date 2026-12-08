"use client";

import { PageHeader } from "@/components/portal";
import { legalDocuments } from "@/lib/data/legal";

/**
 * Admin legal documents — read-only view of the legal drafts maintained in
 * `lib/data/legal.ts`. Drafts are pending independent legal review; edit the
 * source file to update the published pages under /legal.
 */
export default function AdminLegalPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Documents légaux"
        description="Brouillons TURELAX — modifiables dans lib/data/legal.ts. Relecture juridique indépendante requise avant mise en ligne."
      />

      <div className="grid gap-4 md:grid-cols-2">
        {legalDocuments.map((doc) => (
          <div key={doc.slug} className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
              /legal/{doc.slug} — maj {doc.updatedAt}
            </p>
            <h3 className="mt-2 font-semibold text-slate-100">{doc.title.fr}</h3>
            <p className="mt-1 text-xs text-slate-400">{doc.summary.fr}</p>
            <p className="mt-2 text-xs text-slate-500">{doc.sections.length} sections</p>
          </div>
        ))}
      </div>
    </div>
  );
}