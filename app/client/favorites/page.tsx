"use client";

import { PageHeader } from "@/components/portal";
import FavoritesList from "@/components/turelax/FavoritesList";
import useLocale from "@/components/turelax/useLocale";
import { t } from "@/lib/i18n/shared";

/** Customer favorites — locally saved products (non-sensitive identifiers). */
export default function ClientFavoritesPage() {
  const locale = useLocale();
  return (
    <div className="space-y-6">
      <PageHeader
        title={t(locale, "client.pages.favoritesTitle")}
        description={t(locale, "client.pages.favoritesDesc")}
      />
      <FavoritesList locale={locale} />
    </div>
  );
}