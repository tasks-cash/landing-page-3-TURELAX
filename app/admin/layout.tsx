import type { Metadata } from "next";
import { DashboardShell } from "@/components/portal";

export const metadata: Metadata = {
  title: "Administration — TURELAX",
  description: "Gérez le catalogue, les demandes clients et le site TURELAX.",
};

export default function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  return <DashboardShell variant="admin">{children}</DashboardShell>;
}
