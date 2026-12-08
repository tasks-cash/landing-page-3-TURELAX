import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/turelax/PageHero";
import { faqItems } from "@/lib/data/public-content";
import { company } from "@/lib/config/company";
import { getLocale, pick, t } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "FAQ — Questions fréquentes TURELAX",
  description:
    "Devis, personnalisation, produits, livraison professionnelle : les réponses aux questions fréquentes sur TURELAX.",
  alternates: { canonical: "/faq" },
};

export default async function FaqPage() {
  const locale = await getLocale();

  return (
    <main>
      <PageHero
        height="sm"
        eyebrow="TURELAX"
        title={t(locale, "faq.headline")}
        intro={t(locale, "faq.intro")}
        image="/images/turelax/band-materials.webp"
      />

      <section className="tx-section-tight">
        <div className="tx-container-narrow">
          <div className="divide-y divide-black/10 border-y border-black/10">
            {faqItems.map((item) => (
              <details key={item.question.fr} className="group py-6">
                <summary className="flex cursor-pointer items-center justify-between gap-6 text-left font-display text-2xl text-ink">
                  {String(pick(item.question, locale))}
                  <span className="text-sand-deep transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="tx-body mt-4">{String(pick(item.answer, locale))}</p>
              </details>
            ))}
          </div>

          <div className="mt-12 tx-card p-8 text-center">
            <h2 className="tx-display text-3xl text-ink">{t(locale, "contact.headline")}</h2>
            <p className="tx-body mt-3">
              <a href={company.emailUri} className="underline underline-offset-4">
                {company.supportEmail}
              </a>{" "}
              —{" "}
              <a href={company.phoneUri} className="underline underline-offset-4">
                {company.phoneDisplay}
              </a>
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/contact" className="tx-btn tx-btn-primary">
                {t(locale, "buttons.contactUs")}
              </Link>
              <Link href="/devis" className="tx-btn tx-btn-outline">
                {t(locale, "buttons.requestQuote")}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}