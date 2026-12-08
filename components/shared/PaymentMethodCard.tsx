import { CreditCard, Building2, FileText, Wallet } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type PaymentMethodCardProps = {
  title: string;
  description: string;
  icon?: LucideIcon;
  available?: boolean;
  note?: string;
};

export default function PaymentMethodCard({
  title,
  description,
  icon: Icon = CreditCard,
  available = true,
  note,
}: PaymentMethodCardProps) {
  const icons: Record<string, LucideIcon> = {
    payoneer: Wallet,
    bank: Building2,
    invoice: FileText,
    card: CreditCard,
  };

  const ResolvedIcon = Icon || CreditCard;

  return (
    <div
      className={`rounded-2xl border p-6 ${
        available
          ? "border-white/[0.07] bg-[#131A2B]/80"
          : "border-white/[0.04] bg-white/[0.02] opacity-60"
      }`}
    >
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet-500/25 bg-violet-500/10 text-violet-400">
          <ResolvedIcon className="h-6 w-6" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-white">{title}</h3>
            {!available && (
              <span className="rounded bg-slate-700/50 px-2 py-0.5 text-[10px] font-semibold uppercase text-slate-400">
                Coming Soon
              </span>
            )}
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">{description}</p>
          {note && (
            <p className="mt-3 rounded-lg border border-violet-500/20 bg-violet-500/5 px-3 py-2 text-xs text-violet-200/80">
              {note}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export { Wallet, Building2, FileText, CreditCard };
