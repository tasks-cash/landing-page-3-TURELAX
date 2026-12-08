import type { Metadata } from "next";
import PageHero from "@/components/turelax/PageHero";
import FavoritesList from "@/components/turelax/FavoritesList";
import { getLocale, t } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Mes favoris — TURELAX",
  description: "Retrouvez les produits TURELAX enregistrés dans vos favoris.",
  alternates: { canonical: "/favoris" },
  robots: { index: false },
};

export default async function FavorisPage() {
  const locale = await getLocale();
  return (
    <main>
      <PageHero
        height="sm"
        eyebrow="TURELAX"
        title={t(locale, "favorites.headline")}
        intro={t(locale, "favorites.intro")}
        image="/images/turelax/mat-oak.webp"
      />
      <section className="tx-section-tight">
        <div className="tx-container">
          <FavoritesList locale={locale} />
        </div>
      </section>
    </main>
  );
}