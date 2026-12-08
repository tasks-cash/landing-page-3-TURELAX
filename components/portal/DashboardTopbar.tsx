"use client";

import Link from "next/link";
import { Bell, Search, Menu, Plus } from "lucide-react";
import type { PortalVariant } from "./DashboardSidebar";
import { useClient } from "./ClientProvider";
import { useDialogs } from "./dialogs";
import useLocale from "@/components/turelax/useLocale";
import { t } from "@/lib/i18n/shared";

type DashboardTopbarProps = {
  variant: PortalVariant;
  onMenuClick: () => void;
};

export default function DashboardTopbar({ variant, onMenuClick }: DashboardTopbarProps) {
  const isAdmin = variant === "admin";
  const isClient = variant === "client";
  const { client } = useClient();
  const { openNotifications, openCreateProject } = useDialogs();
  const locale = useLocale();

  if (isClient) {
    return (
      <header className="lux-topbar sticky top-0 z-30 flex h-[60px] shrink-0 items-center justify-between gap-4 px-5 sm:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            className="rounded-xl p-2 text-[#77736D] transition hover:bg-[#F1EFEA] hover:text-[#171717] lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button type="button" onClick={openCreateProject} className="lux-btn-primary hidden sm:inline-flex">
            <Plus className="h-3.5 w-3.5" />
            {t(locale, "client.request.new")}
          </button>
          <button
            type="button"
            onClick={openNotifications}
            className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2DED6] text-[#77736D] transition hover:border-[#D8D2C8] hover:text-[#171717]"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#BFA17B]" />
          </button>
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2DED6] bg-[#EEECE6] text-[11px] font-semibold text-[#171717]">
            {client?.initials || "CL"}
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-white/[0.06] bg-[#111827]/80 px-4 backdrop-blur-2xl sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-xl p-2 text-slate-400 transition hover:bg-white/5 hover:text-white lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="relative hidden md:block">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="search"
            placeholder={isAdmin ? "Search clients, orders, projects..." : "Search projects, invoices..."}
            className={`w-72 rounded-xl border border-white/[0.06] bg-white/[0.03] py-2 pl-10 pr-4 text-sm text-white placeholder:text-slate-600 transition focus:outline-none focus:ring-2 ${
              isAdmin ? "focus:border-violet-500/40 focus:ring-violet-500/20" : "focus:border-violet-500/40 focus:ring-violet-500/20"
            }`}
          />
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        {isAdmin ? (
          <Link
            href="/admin/invoices/new"
            className="hidden items-center gap-1.5 rounded-xl border border-violet-500/30 bg-violet-500/10 px-3.5 py-2 text-xs font-semibold text-violet-300 transition hover:border-violet-400/50 hover:bg-violet-500/15 sm:inline-flex"
          >
            <Plus className="h-3.5 w-3.5" />
            New Invoice
          </Link>
        ) : (
          <Link
            href="/client/new-project"
            className="hidden items-center gap-1.5 rounded-xl border border-violet-500/30 bg-violet-500/10 px-3.5 py-2 text-xs font-semibold text-violet-300 transition hover:border-violet-400/50 hover:bg-violet-500/15 sm:inline-flex"
          >
            <Plus className="h-3.5 w-3.5" />
            New Project
          </Link>
        )}
        <Link
          href={isAdmin ? "/admin/dashboard" : "/client/notifications"}
          className="relative rounded-xl p-2 text-slate-400 transition hover:bg-white/5 hover:text-white"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          <span
            className={`absolute right-1.5 top-1.5 h-2 w-2 rounded-full ${
              isAdmin ? "bg-violet-400 shadow-[0_0_8px_rgba(139,92,246,0.7)]" : "bg-violet-400 shadow-[0_0_8px_rgba(124,58,237,0.7)]"
            }`}
          />
        </Link>
        <div
          className={`flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br text-xs font-bold text-white ${
            isAdmin
              ? "from-violet-500 to-fuchsia-600 shadow-[0_0_18px_rgba(139,92,246,0.3)]"
              : "from-violet-500 to-blue-600 shadow-[0_0_18px_rgba(124,58,237,0.3)]"
          }`}
        >
          {isAdmin ? "AC" : client?.initials || "CL"}
        </div>
      </div>
    </header>
  );
}
