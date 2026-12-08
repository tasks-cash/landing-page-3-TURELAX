import Link from "next/link";
import { getLocale, t } from "@/lib/i18n";

export default async function NotFound() {
  const locale = await getLocale();
  return (
    <main className="flex min-h-[70vh] items-center bg-cream pt-24">
      <div className="tx-container text-center">
        <p className="tx-eyebrow justify-center">TURELAX</p>
        <h1 className="tx-display tx-h1 mt-6">{t(locale, "errors.notFoundTitle")}</h1>
        <p className="tx-lead mx-auto mt-5 max-w-lg">{t(locale, "errors.notFoundText")}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link href="/" className="tx-btn tx-btn-primary">
            {t(locale, "errors.goHome")}
          </Link>
          <Link href="/produits" className="tx-btn tx-btn-outline">
            {t(locale, "buttons.browseCatalog")}
          </Link>
        </div>
      </div>
    </main>
  );
}