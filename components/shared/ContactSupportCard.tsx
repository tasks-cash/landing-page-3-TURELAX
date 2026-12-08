"use client";

import { Mail, Phone } from "lucide-react";
import { company } from "@/lib/data/company";

type ContactSupportCardProps = {
  className?: string;
  compact?: boolean;
};

/**
 * Direct support contact — email and phone only.
 * Social channels stay disabled and hidden (configuration preserved in
 * lib/data/social for future use).
 */
export default function ContactSupportCard({ className = "", compact = false }: ContactSupportCardProps) {
  return (
    <div className={`rounded-2xl border border-[#E2DED6] bg-white p-5 ${className}`}>
      <p className="text-sm font-semibold text-[#171717]">{company.name} — Assistance</p>
      <p className="mt-1 text-xs text-[#66645F]">
        {compact ? "Reach us anytime during business hours." : company.businessHours}
      </p>

      <div className="mt-4 space-y-2 text-sm">
        <a href="mailto:support@turelax.online" className="flex items-center gap-2 text-[#363636] transition-colors hover:text-[#8B7355]">
          <Mail className="h-4 w-4 text-[#8B7355]" />
          support@turelax.online
        </a>
        <a href="tel:+33751192890" className="flex items-center gap-2 text-[#363636] transition-colors hover:text-[#8B7355]">
          <Phone className="h-4 w-4 text-[#8B7355]" />
          +33 7 51 19 28 90
        </a>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <a href="mailto:support@turelax.online" className="lux-btn-primary !px-4 !py-2 !text-[11px]">
          <Mail className="h-3.5 w-3.5" />
          Envoyer un e-mail
        </a>
        <a href="tel:+33751192890" className="lux-btn-ghost !px-4 !py-2 !text-[11px]">
          <Phone className="h-3.5 w-3.5" />
          Nous appeler
        </a>
      </div>
    </div>
  );
}