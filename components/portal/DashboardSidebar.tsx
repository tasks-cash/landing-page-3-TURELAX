"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, FolderKanban, ShoppingCart, FileText, CreditCard, BarChart3,
  MessageSquare, Headphones, FolderOpen, UserCircle2, Bell, Users,
  Layers, Briefcase, Settings, Scale, BookOpen, UsersRound, LogOut, X, Plus,
  Wallet, Target, Flag, FileCheck, Quote, Calendar, Star, Activity,
  Shield, Key, Gift, Receipt, MapPin, ClipboardList, Download, HardDrive,
  Store,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import CompanyLogo from "@/components/shared/CompanyLogo";
import { useClient } from "./ClientProvider";
import useLocale from "@/components/turelax/useLocale";
import { t } from "@/lib/i18n/shared";

export type PortalVariant = "client" | "admin";

type NavItem = { href: string; label: string; icon: React.ReactNode; badgeKey?: "projects" | "orders" | "support" | "messages" };
type NavGroup = { title: string; items: NavItem[] };

function useClientNav(): NavGroup[] {
  const locale = useLocale();
  return [
    {
      title: "TURELAX",
      items: [
        { href: "/client/dashboard", label: t(locale, "client.nav.overview"), icon: <LayoutDashboard className="h-[18px] w-[18px]" strokeWidth={1.75} /> },
        { href: "/client/favorites", label: t(locale, "client.nav.favorites"), icon: <Star className="h-[18px] w-[18px]" strokeWidth={1.75} /> },
        { href: "/client/requests", label: t(locale, "client.nav.requests"), icon: <ClipboardList className="h-[18px] w-[18px]" strokeWidth={1.75} /> },
        { href: "/client/quotes", label: t(locale, "client.nav.quotes"), icon: <Quote className="h-[18px] w-[18px]" strokeWidth={1.75} /> },
        { href: "/client/orders", label: t(locale, "client.nav.orders"), icon: <ShoppingCart className="h-[18px] w-[18px]" strokeWidth={1.75} /> },
        { href: "/client/invoices", label: t(locale, "client.nav.invoices"), icon: <Receipt className="h-[18px] w-[18px]" strokeWidth={1.75} /> },
        { href: "/client/profile", label: t(locale, "client.nav.profile"), icon: <UserCircle2 className="h-[18px] w-[18px]" strokeWidth={1.75} /> },
        { href: "/client/support", label: t(locale, "client.nav.support"), icon: <Headphones className="h-[18px] w-[18px]" strokeWidth={1.75} /> },
      ],
    },
  ];
}

const adminNav: NavGroup[] = [
  {
    title: "Overview",
    items: [
      { href: "/admin/dashboard", label: "Dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
    ],
  },
  {
    title: "Catalogue",
    items: [
      { href: "/admin/products", label: "Produits", icon: <ShoppingCart className="h-4 w-4" /> },
      { href: "/admin/categories", label: "Catégories", icon: <Layers className="h-4 w-4" /> },
      { href: "/admin/collections", label: "Collections", icon: <Briefcase className="h-4 w-4" /> },
      { href: "/admin/requests", label: "Demandes", icon: <MessageSquare className="h-4 w-4" />, badgeKey: "messages" },
    ],
  },
  {
    title: "Management",
    items: [
      { href: "/admin/clients", label: "Clients", icon: <Users className="h-4 w-4" /> },
      { href: "/admin/projects", label: "Projects", icon: <FolderKanban className="h-4 w-4" />, badgeKey: "projects" },
      { href: "/admin/orders", label: "Orders", icon: <ShoppingCart className="h-4 w-4" />, badgeKey: "orders" },
    ],
  },
  {
    title: "Communication",
    items: [
      { href: "/admin/support", label: "Support", icon: <Headphones className="h-4 w-4" />, badgeKey: "support" },
      { href: "/admin/messages", label: "Messages", icon: <MessageSquare className="h-4 w-4" />, badgeKey: "messages" },
    ],
  },
  {
    title: "System",
    items: [
      { href: "/admin/users", label: "Users & Team", icon: <UsersRound className="h-4 w-4" /> },
      { href: "/admin/legal", label: "Legal Pages", icon: <Scale className="h-4 w-4" /> },
      { href: "/admin/settings", label: "Settings", icon: <Settings className="h-4 w-4" /> },
    ],
  },
];

type DashboardSidebarProps = {
  variant: PortalVariant;
  mobileOpen: boolean;
  onMobileClose: () => void;
};

function ClientSidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { logout } = useClient();
  const locale = useLocale();
  const clientNav = useClientNav();

  return (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className="px-5 pb-2 pt-6">
        <CompanyLogo variant="compact" />
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {clientNav.map((group) => (
          <div key={group.title} className="mb-6 last:mb-0">
            <p className="lux-label mb-2 px-3">{group.title}</p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      className={`lux-nav-item ${active ? "lux-nav-item-active" : ""}`}
                    >
                      <span className={active ? "text-[#8B7355]" : "text-[#77736D]"}>{item.icon}</span>
                      <span className="flex-1">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* User */}
      <div className="shrink-0 space-y-0.5 border-t border-[#E2DED6] p-3">
        <Link
          href="/produits"
          onClick={onNavigate}
          className="lux-nav-item w-full"
        >
          <Store className="h-[18px] w-[18px] text-[#77736D]" strokeWidth={1.75} />
          {t(locale, "client.nav.backToCatalog")}
        </Link>
        <button
          type="button"
          onClick={() => logout()}
          className="lux-nav-item w-full text-[#77736D] hover:text-[#171717]"
        >
          <LogOut className="h-[18px] w-[18px]" strokeWidth={1.75} />
          {t(locale, "client.nav.signOut")}
        </button>
      </div>
    </div>
  );
}

function AdminSidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const [counters, setCounters] = useState<Record<string, { value: number; label: string }>>({});

  // Centralized, database-driven badge counters — same source for sidebar
  // and dashboard. Definitions live in /api/admin/counters with tooltips.
  useEffect(() => {
    let alive = true;
    async function load() {
      try {
        const res = await fetch("/api/admin/counters", { cache: "no-store" });
        const data = await res.json();
        if (alive && data?.ok) setCounters(data.counters ?? {});
      } catch {
        /* badges stay hidden when counters are unavailable */
      }
    }
    load();
    const t = setInterval(load, 60_000);
    return () => { alive = false; clearInterval(t); };
  }, []);

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 shrink-0 items-center gap-2.5 border-b border-white/[0.06] px-5">
        <CompanyLogo variant="compact" />
        <p className="text-[10px] font-medium uppercase tracking-widest text-slate-500">Admin Panel</p>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {adminNav.map((group) => (
          <div key={group.title} className="mb-5 last:mb-0">
            <p className="mb-1.5 px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-600">{group.title}</p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-all duration-200 ${
                        active ? "bg-violet-500/10 text-violet-300" : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
                      }`}
                    >
                      {active && (
                        <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-r-full bg-violet-400 shadow-[0_0_10px_rgba(139,92,246,0.8)]" />
                      )}
                      <span className={active ? "text-violet-400" : "text-slate-500 group-hover:text-slate-300"}>{item.icon}</span>
                      <span className="flex-1">{item.label}</span>
                      {item.badgeKey && counters[item.badgeKey] && counters[item.badgeKey].value > 0 && (
                        <span
                          title={counters[item.badgeKey].label}
                          className="rounded-full bg-violet-500/15 px-1.5 py-0.5 text-[10px] font-bold leading-none text-violet-300"
                        >
                          {counters[item.badgeKey].value}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="shrink-0 border-t border-white/[0.06] p-3">
        <Link href="/" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-slate-500 transition hover:bg-white/[0.04] hover:text-white">
          <LogOut className="h-4 w-4" />
          Back to Site
        </Link>
      </div>
    </div>
  );
}

export default function DashboardSidebar({ variant, mobileOpen, onMobileClose }: DashboardSidebarProps) {
  const isClient = variant === "client";

  return (
    <>
      <aside className={`fixed inset-y-0 left-0 z-40 hidden w-[17rem] lg:block ${isClient ? "lux-sidebar" : "dashboard-sidebar"}`}>
        {isClient ? <ClientSidebarContent /> : <AdminSidebarContent />}
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onMobileClose}
              className="fixed inset-0 z-40 bg-black/80 backdrop-blur-md lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className={`fixed inset-y-0 left-0 z-50 w-[17rem] lg:hidden ${isClient ? "lux-sidebar m-3 h-[calc(100vh-24px)]" : "dashboard-sidebar"}`}
            >
              <button
                type="button"
                onClick={onMobileClose}
                className="absolute right-3 top-4 z-10 rounded-lg p-1.5 text-zinc-500 hover:bg-white/5 hover:text-white"
                aria-label="Close menu"
              >
                <X className="h-4 w-4" />
              </button>
              {isClient ? <ClientSidebarContent onNavigate={onMobileClose} /> : <AdminSidebarContent onNavigate={onMobileClose} />}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
