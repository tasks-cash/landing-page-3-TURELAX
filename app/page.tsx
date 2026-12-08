import type { Metadata } from "next";
import Link from "next/link";
import { getCategories, getCollectionBySlug, getFeaturedProducts } from "@/lib/catalog/queries";
import ProductCard from "@/components/turelax/ProductCard";
import SectionHeading from "@/components/turelax/SectionHeading";
import { aboutContent, faqItems, howItWorksSteps, materialHighlights } from "@/lib/data/public-content";
import { company } from "@/lib/config/company";
import { site } from "@/lib/config/site";
import { getLocale, pick, t } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: site.seo.defaultTitle.fr,
    description: site.seo.description.fr,
    alternates: { canonical: "/" },
    openGraph: {
      title: site.seo.defaultTitle.fr,
      description: site.seo.description.fr,
      url: "/",
      siteName: company.brand,
    },
  };
}

export default async function HomePage() {
  const locale = await getLocale();
  const [categories, featured, signature] = await Promise.all([
    getCategories(),
    getFeaturedProducts(6),
    getCollectionBySlug("matieres-signature"),
  ]);

  return (
    <main>
      {/* 1 — Hero */}
      <section className="relative flex min-h-[92vh] items-end overflow-hidden">
        <img src="/images/turelax/hero-main.webp" alt="" className="tx-img absolute inset-0" />
        <div className="tx-overlay-dark" />
        <div className="tx-container relative w-full pt-32 pb-20 text-white">
          <p className="tx-eyebrow !text-white/75">TURELAX</p>
          <h1 className="tx-display tx-h1 mt-6 max-w-4xl !text-white">
            {t(locale, "common.slogan")}
          </h1>
          <p className="tx-lead mt-7 max-w-2xl !text-white/85">
            {t(locale, "catalog.intro")}
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/collections" className="tx-btn tx-btn-light">
              {t(locale, "buttons.discoverCollections")}
            </Link>
            <Link
              href="/devis"
              className="tx-btn tx-btn-outline !border-white/50 !text-white hover:!bg-white hover:!text-ink"
            >
              {t(locale, "buttons.requestQuote")}
            </Link>
          </div>
        </div>
      </section>

      {/* 2 — Explore categories */}
      <section className="tx-section">
        <div className="tx-container">
          <SectionHeading
            eyebrow={t(locale, "nav.categories")}
            title={t(locale, "buttons.exploreProducts")}
            intro={t(locale, "catalog.intro")}
            action={{ href: "/categories", label: t(locale, "common.viewAll") }}
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className="tx-card tx-card-hover group"
              >
                <div className="tx-media tx-img-hover aspect-[4/3]">
                  <img
                    src={cat.coverImage || "/images/turelax/hero-main.webp"}
                    alt={String(pick(cat.name, locale))}
                    className="tx-img"
                    loading="lazy"
                  />
                  <div className="tx-overlay-soft" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl text-ink">{String(pick(cat.name, locale))}</h3>
                  <p className="tx-small mt-2 line-clamp-2">{String(pick(cat.shortDescription, locale))}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3 — Featured collection editorial */}
      {signature && (
        <section className="relative overflow-hidden bg-cream">
          <div className="tx-container grid items-center gap-12 py-20 lg:grid-cols-2">
            <div>
              <p className="tx-eyebrow">{t(locale, "nav.collections")}</p>
              <h2 className="tx-display tx-h2 mt-5">{String(pick(signature.name, locale))}</h2>
              <p className="tx-lead mt-6">{String(pick(signature.intro, locale))}</p>
              <p className="tx-body mt-4">{String(pick(signature.story, locale))}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href={`/collections/${signature.slug}`} className="tx-btn tx-btn-primary">
                  {t(locale, "common.discover")}
                </Link>
                <Link href="/collections" className="tx-link self-center">
                  {t(locale, "nav.collections")}
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="tx-media aspect-[3/4]">
                <img src="/images/turelax/mat-oak.webp" alt="" className="tx-img" loading="lazy" />
              </div>
              <div className="tx-media mt-10 aspect-[3/4]">
                <img src="/images/turelax/mat-walnut.webp" alt="" className="tx-img" loading="lazy" />
              </div>
            </div>
          </div>
        </section>
      )}
      {/* 4 — Featured products */}
      <section className="tx-section">
        <div className="tx-container">
          <SectionHeading
            eyebrow="TURELAX"
            title={t(locale, "catalog.featured")}
            intro={t(locale, "catalog.demoNote")}
            action={{ href: "/produits", label: t(locale, "common.viewAll") }}
          />
          <div className="tx-grid-products mt-12">
            {featured.map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                locale={locale}
                variant={i === 0 ? "featured" : "standard"}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5 — Custom products */}
      <section className="relative overflow-hidden">
        <div className="grid lg:grid-cols-2">
          <div className="tx-media min-h-[420px]">
            <img src="/images/turelax/band-custom.webp" alt="" className="tx-img" loading="lazy" />
          </div>
          <div className="flex items-center bg-ink text-white">
            <div className="px-8 py-16 md:px-16">
              <p className="tx-eyebrow !text-white/70">{t(locale, "nav.custom")}</p>
              <h2 className="tx-display mt-5 max-w-lg text-4xl text-white md:text-5xl">
                {t(locale, "custom.headline")}
              </h2>
              <p className="tx-lead mt-6 max-w-xl !text-white/80">{t(locale, "custom.intro")}</p>
              <ol className="mt-8 space-y-3">
                {[
                  t(locale, "forms.category"),
                  t(locale, "forms.dimensions"),
                  t(locale, "forms.materials"),
                  t(locale, "forms.quantity"),
                ].map((step, i) => (
                  <li key={step} className="flex items-center gap-4 text-sm text-white/85">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/30 text-[11px] font-bold">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
              <Link href="/sur-mesure" className="tx-btn tx-btn-light mt-9">
                {t(locale, "buttons.customRequest")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6 — Materials and possibilities */}
      <section className="tx-section bg-white">
        <div className="tx-container">
          <SectionHeading
            eyebrow={t(locale, "catalog.materials")}
            title={t(locale, "product.customPossibilities")}
            intro={t(locale, "custom.intro")}
          />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {materialHighlights.map((mat) => (
              <div key={mat.image} className="tx-card tx-card-hover">
                <div className="tx-media tx-img-hover aspect-square">
                  <img src={mat.image} alt={String(pick(mat.name, locale))} className="tx-img" loading="lazy" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl text-ink">{String(pick(mat.name, locale))}</h3>
                  <p className="tx-small mt-2">{String(pick(mat.text, locale))}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7 — Professional & wholesale */}
      <section className="bg-forest text-white">
        <div className="tx-container grid gap-12 py-20 lg:grid-cols-2">
          <div>
            <p className="tx-eyebrow !text-white/70">{t(locale, "nav.professionals")}</p>
            <h2 className="tx-display mt-5 max-w-xl text-4xl text-white md:text-5xl">
              {t(locale, "wholesale.headline")}
            </h2>
            <p className="tx-lead mt-6 max-w-xl !text-white/80">{t(locale, "wholesale.intro")}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/professionnels" className="tx-btn tx-btn-light">
                {t(locale, "buttons.proPricing")}
              </Link>
              <Link href="/devis" className="tx-btn tx-btn-outline !border-white/40 !text-white">
                {t(locale, "buttons.requestQuote")}
              </Link>
            </div>
          </div>
          <div className="tx-media aspect-[4/3] self-center">
            <img src="/images/turelax/band-professional.webp" alt="" className="tx-img" loading="lazy" />
          </div>
        </div>
      </section>
      {/* 8 — How it works */}
      <section className="tx-section bg-cream/60">
        <div className="tx-container">
          <SectionHeading
            eyebrow={t(locale, "howItWorks.headline")}
            title={t(locale, "howItWorks.headline")}
            align="center"
          />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {howItWorksSteps.map((step, i) => (
              <div key={step.title.fr} className="border-t border-ink/15 pt-6">
                <p className="font-display text-4xl text-sand-deep">0{i + 1}</p>
                <h3 className="mt-3 font-display text-2xl text-ink">{String(pick(step.title, locale))}</h3>
                <p className="tx-small mt-2">{String(pick(step.text, locale))}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/comment-ca-marche" className="tx-link">
              {t(locale, "nav.howItWorks")}
            </Link>
          </div>
        </div>
      </section>

      {/* 9 — About TURELAX */}
      <section className="tx-section bg-white">
        <div className="tx-container-narrow text-center">
          <p className="tx-eyebrow justify-center">{t(locale, "nav.about")}</p>
          <h2 className="tx-display tx-h2 mt-6">{String(pick(aboutContent.intro, locale))}</h2>
          <p className="tx-lead mt-7">{String(pick(aboutContent.body, locale))}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link href="/a-propos" className="tx-btn tx-btn-outline">
              {t(locale, "nav.about")}
            </Link>
            <Link href="/contact" className="tx-btn tx-btn-primary">
              {t(locale, "buttons.contactUs")}
            </Link>
          </div>
        </div>
      </section>

      {/* 10 — FAQ & final CTA */}
      <section className="bg-ink text-white">
        <div className="tx-container grid gap-14 py-20 lg:grid-cols-2">
          <div>
            <p className="tx-eyebrow !text-white/70">{t(locale, "faq.headline")}</p>
            <h2 className="tx-display mt-5 max-w-md text-4xl text-white md:text-5xl">
              {t(locale, "faq.intro")}
            </h2>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/collections" className="tx-btn tx-btn-light">
                {t(locale, "buttons.discoverCollections")}
              </Link>
              <Link href="/devis" className="tx-btn tx-btn-outline !border-white/40 !text-white">
                {t(locale, "buttons.requestQuote")}
              </Link>
            </div>
            <p className="tx-small mt-8 !text-white/70">
              <a href={company.emailUri} className="underline underline-offset-4">
                {company.supportEmail}
              </a>{" "}
              —{" "}
              <a href={company.phoneUri} className="underline underline-offset-4">
                {company.phoneDisplay}
              </a>
            </p>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {faqItems.slice(0, 4).map((item) => (
              <details key={item.question.fr} className="group py-5">
                <summary className="flex cursor-pointer items-center justify-between gap-6 text-left font-display text-xl text-white">
                  {String(pick(item.question, locale))}
                  <span className="text-white/50 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="tx-small mt-3 !text-white/75">{String(pick(item.answer, locale))}</p>
              </details>
            ))}
            <div className="py-6">
              <Link href="/faq" className="tx-link !text-white">
                {t(locale, "faq.headline")}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}