import { Metadata } from "next";
import { company } from "@/lib/data/company";

export const metadata: Metadata = {
  title: "Sign In",
  description: `Sign in to the ${company.name} client portal — manage projects, invoices, and deliverables in a secure workspace.`,
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
