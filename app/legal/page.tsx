import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/turelax/PageHero";
import { legalDocuments } from "@/lib/data/legal";
import { company } from "@/lib/config/company";
import { getLocale, pick, t } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Centre légal — TURELAX",
  description:
    "Mentions légales, conditions générales, confidentialité, cookies et politiques TURELAX.",
  alternates: { canonical: "/legal" },
};

export default async function LegalCenterPage() {
  const locale = await getLocale();

  return (
    <main>
      <PageHero
        height="sm"
        eyebrow="TURELAX"
        title={t(locale, "nav.legal")}
        intro={
          locale === "fr"
            ? "Documents légaux et politiques de Turelax SASU. Brouillons soumis à relecture juridique indépendante."
            : "Legal documents and policies of Turelax SASU. Drafts subject to independent legal review."
        }
        image="/images/turelax/mat-walnut.webp"
      />

      <section className="tx-section-tight">
        <div className="tx-container">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {legalDocuments.map((doc) => (
              <Link key={doc.slug} href={`/legal/${doc.slug}`} className="tx-card tx-card-hover p-7">
                <p className="text-[10px] font-bold tracking-[0.2em] text-sand-deep uppercase">
                  {doc.updatedAt}
                </p>
                <h2 className="font-display mt-3 text-2xl text-ink">{String(pick(doc.title, locale))}</h2>
                <p className="tx-small mt-3">{String(pick(doc.summary, locale))}</p>
                <span className="tx-link mt-5 !text-[10px]">{t(locale, "common.open")}</span>
              </Link>
            ))}
          </div>

          <div className="tx-card mt-12 p-8">
            <h2 className="tx-display text-2xl text-ink">{company.legalName}</h2>
            <p className="tx-small mt-2">{company.companyLine}</p>
            <p className="tx-small mt-1">{company.address.full}</p>
            <p className="tx-small mt-1">
              {company.supportEmail} — {company.phoneDisplay}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}