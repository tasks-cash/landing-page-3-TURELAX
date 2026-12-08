"use client";

import { PageHeader } from "@/components/portal";
import ClientRequestsList from "@/components/portal/ClientRequestsList";
import useLocale from "@/components/turelax/useLocale";
import { t } from "@/lib/i18n/shared";

/** Customer requests — real requests submitted with this account's email. */
export default function ClientRequestsPage() {
  const locale = useLocale();
  return (
    <div className="space-y-6">
      <PageHeader
        title={t(locale, "client.pages.requestsTitle")}
        description={t(locale, "client.pages.requestsDesc")}
      />
      <ClientRequestsList variant="requests" />
    </div>
  );
}