"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ClipboardList, Quote, ShoppingCart, Receipt, Star,
  Store, Wand2, Headphones, Mail, Phone, Plus,
} from "lucide-react";
import { PageHeader } from "@/components/portal";
import { useDialogs } from "@/components/portal/dialogs";
import { clientApi } from "@/lib/client/api";
import useLocale from "@/components/turelax/useLocale";
import { t } from "@/lib/i18n/shared";

/**
 * Customer overview — real counters from the existing client APIs where
 * available, honest placeholders otherwise. No fabricated statistics.
 */
export default function ClientDashboardPage() {
  const locale = useLocale();
  const { openCreateProject } = useDialogs();
  const [requests, setRequests] = useState<number | null>(null);
  const [quotes, setQuotes] = useState<number | null>(null);
  const [orders, setOrders] = useState<number | null>(null);
  const [invoices, setInvoices] = useState<number | null>(null);
  const [favorites, setFavorites] = useState<number | null>(null);

  useEffect(() => {
    let alive = true;
    fetch("/api/client/requests", { credentials: "include" })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        if (!alive) return;
        const list = Array.isArray(d.requests) ? d.requests : [];
        setRequests(list.length);
        setQuotes(list.filter((r: { type?: string }) => r.type === "quote").length);
      })
      .catch(() => alive && (setRequests(null), setQuotes(null)));
    clientApi
      .getOrders()
      .then((r) => alive && setOrders(Array.isArray(r.orders) ? r.orders.length : 0))
      .catch(() => alive && setOrders(null));
    clientApi
      .getInvoices()
      .then((r) => alive && setInvoices(Array.isArray(r.invoices) ? r.invoices.length : 0))
      .catch(() => alive && setInvoices(null));
    try {
      const raw = window.localStorage.getItem("turelax_favorites");
      const ids: string[] = raw ? JSON.parse(raw) : [];
      setFavorites(Array.isArray(ids) ? ids.length : 0);
    } catch {
      setFavorites(null);
    }
    return () => {
      alive = false;
    };
  }, []);

  const sections = [
    { href: "/client/requests", icon: ClipboardList, title: t(locale, "client.overview.requests"), count: requests },
    { href: "/client/quotes", icon: Quote, title: t(locale, "client.overview.quotes"), count: quotes },
    { href: "/client/orders", icon: ShoppingCart, title: t(locale, "client.overview.orders"), count: orders },
    { href: "/client/invoices", icon: Receipt, title: t(locale, "client.overview.invoices"), count: invoices },
    { href: "/client/favorites", icon: Star, title: t(locale, "client.overview.favorites"), count: favorites },
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        title={t(locale, "client.overview.welcome")}
        description={t(locale, "client.overview.subtitle")}
        actions={
          <button type="button" onClick={openCreateProject} className="lux-btn-primary">
            <Plus className="h-3.5 w-3.5" />
            {t(locale, "client.request.new")}
          </button>
        }
      />

      {/* Section overview */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {sections.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="lux-card flex items-start gap-4 p-6"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E2DED6] bg-[#F8F7F4]">
              <s.icon className="h-4.5 w-4.5 text-[#8B7355]" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-[#171717]">{s.title}</p>
              <p className="mt-1 font-display text-3xl text-[#171717]">
                {s.count === null ? "—" : s.count}
              </p>
              <p className="mt-1 text-xs text-[#77736D]">
                {s.count ? t(locale, "common.viewAll") : t(locale, "client.overview.emptySection")}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick actions */}
      <div className="rounded-2xl border border-[#E2DED6] bg-white p-6">
        <p className="lux-label">{t(locale, "client.overview.quickActions")}</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Link href="/produits" className="lux-btn-ghost justify-center">
            <Store className="h-4 w-4" />
            {t(locale, "client.overview.browseCatalog")}
          </Link>
          <Link href="/devis" className="lux-btn-ghost justify-center">
            <Quote className="h-4 w-4" />
            {t(locale, "client.overview.requestQuote")}
          </Link>
          <Link href="/sur-mesure" className="lux-btn-ghost justify-center">
            <Wand2 className="h-4 w-4" />
            {t(locale, "client.overview.requestCustom")}
          </Link>
          <Link href="/client/support" className="lux-btn-ghost justify-center">
            <Headphones className="h-4 w-4" />
            {t(locale, "client.common.contactSupport")}
          </Link>
        </div>
      </div>

      {/* Contact support */}
      <div className="rounded-2xl border border-[#E2DED6] bg-[#F8F7F4] p-6">
        <p className="lux-label">{t(locale, "client.support.directContact")}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a href="mailto:support@turelax.online" className="lux-btn-primary">
            <Mail className="h-4 w-4" />
            {t(locale, "client.common.sendEmail")}
          </a>
          <a href="tel:+33751192890" className="lux-btn-ghost">
            <Phone className="h-4 w-4" />
            {t(locale, "client.common.callUs")}
          </a>
        </div>
        <p className="mt-4 text-xs text-[#77736D]">{t(locale, "client.overview.ordersNote")}</p>
      </div>
    </div>
  );
}