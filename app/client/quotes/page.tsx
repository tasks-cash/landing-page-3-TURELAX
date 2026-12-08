"use client";

import { PageHeader } from "@/components/portal";
import ClientRequestsList from "@/components/portal/ClientRequestsList";
import useLocale from "@/components/turelax/useLocale";
import { t } from "@/lib/i18n/shared";

/** Customer quotations — quote requests submitted with this account's email. */
export default function ClientQuotesPage() {
  const locale = useLocale();
  return (
    <div className="space-y-6">
      <PageHeader
        title={t(locale, "client.pages.quotesTitle")}
        description={t(locale, "client.pages.quotesDesc")}
      />
      <ClientRequestsList filterType="quote" variant="quotes" />
    </div>
  );
}