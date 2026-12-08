"use client";

import AuthPageBackground from "@/components/auth/AuthPageBackground";
import LoginHeroPanel from "@/components/auth/LoginHeroPanel";
import PremiumLoginCard from "@/components/auth/PremiumLoginCard";

export default function LoginPage() {
  return (
    <AuthPageBackground premium>
      <div className="login-page-split min-h-screen lg:grid lg:grid-cols-2">
        <LoginHeroPanel />
        <div className="login-form-side relative flex items-center justify-center border-t border-white/[0.04] lg:border-l lg:border-t-0">
          <div className="login-form-side-glow pointer-events-none absolute inset-0" aria-hidden />
          <PremiumLoginCard />
        </div>
      </div>
    </AuthPageBackground>
  );
}
