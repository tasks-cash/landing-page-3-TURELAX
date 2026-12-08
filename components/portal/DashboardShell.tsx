"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import DashboardSidebar, { type PortalVariant } from "./DashboardSidebar";
import DashboardTopbar from "./DashboardTopbar";
import { LuxuryAmbient } from "./luxury";

type DashboardShellProps = {
  variant: PortalVariant;
  children: ReactNode;
};

export default function DashboardShell({ variant, children }: DashboardShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isAdmin = variant === "admin";
  const isClient = variant === "client";

  if (isClient) {
    return (
      <div className="client-portal lux-canvas relative min-h-screen">
        <LuxuryAmbient />
        <DashboardSidebar variant={variant} mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />

        <div className="relative z-10 flex min-h-screen flex-col lg:pl-[17.5rem]">
          <DashboardTopbar variant={variant} onMenuClick={() => setMobileOpen(true)} />
          <main className="flex-1 px-5 py-8 sm:px-8 lg:px-10 xl:px-14 lg:py-10">
            <div className="mx-auto w-full max-w-[1920px]">{children}</div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#111827]">
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div
          className={`absolute -top-40 left-1/3 h-[28rem] w-[28rem] rounded-full blur-[140px] ${
            isAdmin ? "bg-violet-500/[0.07]" : "bg-violet-500/[0.07]"
          }`}
        />
        <div className="absolute bottom-0 right-0 h-[20rem] w-[20rem] rounded-full bg-blue-600/[0.05] blur-[120px]" />
      </div>

      <DashboardSidebar variant={variant} mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />

      <div className="relative z-10 flex min-h-screen flex-col lg:pl-[16.5rem]">
        <DashboardTopbar variant={variant} onMenuClick={() => setMobileOpen(true)} />
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-10 xl:px-12">
          <div className="mx-auto w-full max-w-[1920px]">{children}</div>
        </main>
      </div>
    </div>
  );
}
