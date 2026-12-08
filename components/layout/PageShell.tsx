"use client";

import { ReactNode } from "react";
import { CyberGrid, FloatingOrbs, ParticleBackground } from "@/components/motion";

type PageShellProps = {
  children: ReactNode;
  className?: string;
  particles?: boolean;
  orbs?: boolean;
};

export default function PageShell({
  children,
  className = "",
  particles = false,
  orbs = true,
}: PageShellProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <CyberGrid parallax />
      {orbs && <FloatingOrbs />}
      {particles && <ParticleBackground density={50} />}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
