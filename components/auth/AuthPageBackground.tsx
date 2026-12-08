"use client";

import type { ReactNode } from "react";

type AuthPageBackgroundProps = {
  children: ReactNode;
  orbs?: number;
  particles?: number;
  premium?: boolean;
};

/**
 * TURELAX authentication shell — quiet paper background.
 * (Orbs / particles / grid props are kept for compatibility but unused.)
 */
export default function AuthPageBackground({ children }: AuthPageBackgroundProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-paper">
      <div className="relative z-10">{children}</div>
    </div>
  );
}
