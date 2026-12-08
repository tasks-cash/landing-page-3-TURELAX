import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/turelax/PageHero";
import SectionHeading from "@/components/turelax/SectionHeading";
import { howItWorksSteps } from "@/lib/data/public-content";
import { getLocale, pick, t } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Comment ça marche — TURELAX",
  description:
    "Explorez, personnalisez, demandez un devis, confirmez : découvrez le parcours TURELAX de la découverte du produit à la livraison.",
  alternates: { canonical: "/comment-ca-marche" },
};

export default async function CommentCaMarchePage() {
  const locale = await getLocale();

  return (
    <main>
      <PageHero
        height="sm"
        eyebrow="TURELAX"
        title={t(locale, "howItWorks.headline")}
        intro={t(locale, "custom.intro")}
        image="/images/turelax/hero-editorial.webp"
      />

      <section className="tx-section">
        <div className="tx-container">
          <div className="grid gap-12 lg:grid-cols-2">
            {howItWorksSteps.map((step, i) => (
              <article key={step.title.fr} className="flex gap-8">
                <p className="font-display text-6xl leading-none text-sand-deep">0{i + 1}</p>
                <div>
                  <h2 className="tx-display text-3xl text-ink">{String(pick(step.title, locale))}</h2>
                  <p className="tx-body mt-3">{String(pick(step.text, locale))}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-forest py-16 text-white">
        <div className="tx-container flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="tx-display max-w-xl text-3xl text-white md:text-4xl">
              {t(locale, "buttons.requestQuote")}
            </h2>
            <p className="tx-lead mt-3 !text-white/80">{t(locale, "wholesale.intro")}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/devis" className="tx-btn tx-btn-light">
              {t(locale, "buttons.requestQuote")}
            </Link>
            <Link href="/produits" className="tx-btn tx-btn-outline !border-white/40 !text-white">
              {t(locale, "buttons.browseCatalog")}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}