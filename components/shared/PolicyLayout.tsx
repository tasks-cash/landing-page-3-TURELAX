import type { ReactNode } from "react";
import PageHeader from "@/components/layout/PageHeader";
import { MotionSection } from "@/components/motion";

type PolicyLayoutProps = {
  title: string;
  lastUpdated: string;
  children: ReactNode;
};

export default function PolicyLayout({ title, lastUpdated, children }: PolicyLayoutProps) {
  return (
    <>
      <PageHeader layout="prose" label="Legal" title={title} description={`Last updated: ${lastUpdated}`} />
      <section className="section">
        <div className="container-width">
          <MotionSection>
            <div className="container-prose prose-legal space-y-8 text-slate-400">{children}</div>
          </MotionSection>
        </div>
      </section>
    </>
  );
}

export function PolicySection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <MotionSection>
      <div className="glass-card p-6 md:p-8">
        <h2 className="text-xl font-semibold text-white">{title}</h2>
        <div className="mt-4 space-y-3 text-sm leading-relaxed">{children}</div>
      </div>
    </MotionSection>
  );
}

PolicyLayout.Section = PolicySection;
