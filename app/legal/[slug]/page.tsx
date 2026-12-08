import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/turelax/Breadcrumbs";
import { getLegalDocument, legalDocuments } from "@/lib/data/legal";
import { company } from "@/lib/config/company";
import { getLocale, pick, t } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = getLegalDocument(slug);
  if (!doc) return { title: "Document légal" };
  return {
    title: `${doc.title.fr} — TURELAX`,
    description: doc.summary.fr,
    alternates: { canonical: `/legal/${doc.slug}` },
  };
}

export default async function LegalDocPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const locale = await getLocale();
  const doc = getLegalDocument(slug);
  if (!doc) notFound();

  return (
    <main>
      <Breadcrumbs
        items={[
          { href: "/", label: t(locale, "nav.home") },
          { href: "/legal", label: t(locale, "nav.legal") },
          { label: String(pick(doc.title, locale)) },
        ]}
      />

      <section className="tx-section-tight">
        <div className="tx-container-narrow">
          <p className="tx-eyebrow">{company.legalName}</p>
          <h1 className="tx-display tx-h2 mt-5">{String(pick(doc.title, locale))}</h1>
          <p className="tx-small mt-3">
            {locale === "fr" ? "Dernière mise à jour" : "Last updated"} : {doc.updatedAt}
          </p>

          <div className="prose-legal mt-10">
            {doc.sections.map((section) => (
              <section key={section.heading.fr}>
                <h2>{String(pick(section.heading, locale))}</h2>
                {section.paragraphs.map((p, i) => (
                  <p key={i}>{String(pick(p, locale))}</p>
                ))}
              </section>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-3 border-t border-black/10 pt-8">
            <Link href="/legal" className="tx-btn tx-btn-outline">
              {t(locale, "nav.legal")}
            </Link>
            <Link href="/contact" className="tx-btn tx-btn-primary">
              {t(locale, "buttons.contactUs")}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}