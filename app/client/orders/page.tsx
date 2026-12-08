"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { PageHeader } from "@/components/portal";
import ClientEmptyState from "@/components/portal/ClientEmptyState";
import useLocale from "@/components/turelax/useLocale";
import { t } from "@/lib/i18n/shared";

/**
 * Customer orders — V1 is quotation-based: no direct online checkout exists,
 * so there are no orders to display yet. No fabricated records.
 */
export default function ClientOrdersPage() {
  const locale = useLocale();
  return (
    <div className="space-y-6">
      <PageHeader
        title={t(locale, "client.pages.ordersTitle")}
        description={t(locale, "client.pages.ordersDesc")}
      />

      <ClientEmptyState
        icon={<ShoppingCart className="h-6 w-6" />}
        title={t(locale, "client.empty.ordersTitle")}
        description={t(locale, "client.empty.ordersText")}
        action={
          <Link href="/client/quotes" className="tx-btn tx-btn-primary">
            {t(locale, "client.empty.viewQuotes")}
          </Link>
        }
        secondaryAction={
          <Link href="/produits" className="tx-btn tx-btn-outline">
            {t(locale, "client.empty.browseCatalog")}
          </Link>
        }
      />
    </div>
  );
}