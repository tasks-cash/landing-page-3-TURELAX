import type { Metadata } from "next";
import { DashboardShell } from "@/components/portal";
import { ClientProvider } from "@/components/portal/ClientProvider";
import { DialogProvider } from "@/components/portal/dialogs";
import WelcomeWizard from "@/components/portal/WelcomeWizard";
import { company } from "@/lib/data/company";
import "./client-portal.css";

export const metadata: Metadata = {
  title: `Espace client — ${company.name}`,
  description: "Suivez vos demandes, devis, favoris et contacts avec TURELAX.",
};

export default function ClientPortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClientProvider>
      <DialogProvider>
        <DashboardShell variant="client">{children}</DashboardShell>
        <WelcomeWizard />
      </DialogProvider>
    </ClientProvider>
  );
}
