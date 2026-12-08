"use client";

import { ReactNode } from "react";
import PageHeader from "@/components/layout/PageHeader";
import { MotionSection } from "@/components/motion";

type LegalPageProps = {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
};

export default function LegalPage({ title, lastUpdated, children }: LegalPageProps) {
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

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <MotionSection>
      <div className="glass-card p-6 md:p-8">
        <h2 className="text-xl font-semibold text-white">{title}</h2>
        <div className="mt-4 space-y-3 text-sm leading-relaxed">{children}</div>
      </div>
    </MotionSection>
  );
}

LegalPage.Section = LegalSection;
