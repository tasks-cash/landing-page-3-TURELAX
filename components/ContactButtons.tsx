"use client";

import {
  WhatsAppIcon, TelegramIcon, FacebookIcon, InstagramIcon, YoutubeIcon,
} from "@/components/SocialIcons";
import { Mail, Phone } from "lucide-react";
import { getWhatsAppUrl, getTelegramUrl, getEmailUrl, getPhoneUrl, social } from "@/lib/data/social";

type ContactButtonsProps = {
  size?: "sm" | "md";
  className?: string;
};

const channels = [
  { href: getEmailUrl(), Icon: Mail, label: "Email", hover: "hover:text-violet-400 hover:border-violet-500/40", external: false },
  { href: getPhoneUrl(), Icon: Phone, label: "Phone", hover: "hover:text-emerald-400 hover:border-emerald-500/40", external: false },
  ...(getWhatsAppUrl() ? [{ href: getWhatsAppUrl(), Icon: WhatsAppIcon, label: "WhatsApp", hover: "hover:text-[#25D366] hover:border-[#25D366]/40", external: true }] : []),
  ...(getTelegramUrl("admin") ? [{ href: getTelegramUrl("admin"), Icon: TelegramIcon, label: "Telegram", hover: "hover:text-[#229ED9] hover:border-[#229ED9]/40", external: true }] : []),
  ...(social.facebook ? [{ href: social.facebook, Icon: FacebookIcon, label: "Facebook", hover: "hover:text-[#1877F2] hover:border-[#1877F2]/40", external: true }] : []),
  ...(social.instagram ? [{ href: social.instagram, Icon: InstagramIcon, label: "Instagram", hover: "hover:text-[#E4405F] hover:border-[#E4405F]/40", external: true }] : []),
  ...(social.youtube ? [{ href: social.youtube, Icon: YoutubeIcon, label: "YouTube", hover: "hover:text-[#FF0000] hover:border-[#FF0000]/40", external: true }] : []),
];

export default function ContactButtons({ size = "md", className = "" }: ContactButtonsProps) {
  const dim = size === "sm" ? "h-8 w-8" : "h-10 w-10";
  const iconDim = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {channels.map((ch) => (
        <a
          key={ch.label}
          href={ch.href}
          target={ch.external ? "_blank" : undefined}
          rel={ch.external ? "noopener noreferrer" : undefined}
          aria-label={ch.label}
          title={ch.label}
          className={`flex ${dim} items-center justify-center rounded-lg border border-white/10 text-slate-500 transition-all duration-300 hover:scale-110 ${ch.hover}`}
        >
          <ch.Icon className={iconDim} />
        </a>
      ))}
    </div>
  );
}
