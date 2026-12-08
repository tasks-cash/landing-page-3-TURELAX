import Link from "next/link";
import { Mail } from "lucide-react";

/**
 * TURELAX contact dock — direct contact only.
 * Social icons intentionally omitted: they appear automatically in the footer
 * once real URLs are configured in `lib/config/social.ts`.
 */
export default function ContactDock() {
  return (
    <div className="fixed right-5 bottom-5 z-40 flex flex-col items-end gap-2.5">
      <a
        href="mailto:support@turelax.online"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-paper shadow-[0_12px_30px_rgba(23,23,23,0.25)] transition-transform hover:-translate-y-0.5"
        aria-label="support@turelax.online"
      >
        <Mail className="h-[18px] w-[18px]" strokeWidth={1.6} />
      </a>
      <Link
        href="/contact"
        className="rounded-full border border-black/10 bg-white/95 px-4 py-2 text-[11px] font-bold tracking-[0.16em] text-ink uppercase shadow-[0_10px_26px_rgba(23,23,23,0.12)] transition-transform hover:-translate-y-0.5"
      >
        Contact
      </Link>
    </div>
  );
}