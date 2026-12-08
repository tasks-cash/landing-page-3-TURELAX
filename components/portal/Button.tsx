"use client";

import Link from "next/link";
import { useRef, type ReactNode, type ButtonHTMLAttributes } from "react";
import { Loader2 } from "lucide-react";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "outline" | "success";
type Size = "sm" | "md" | "lg";

const base =
  "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-600 text-white shadow-[0_0_24px_rgba(99,102,241,0.3)] hover:shadow-[0_0_40px_rgba(99,102,241,0.45)] hover:-translate-y-0.5 btn-ripple",
  secondary:
    "border border-indigo-400/30 bg-indigo-500/10 text-indigo-200 hover:border-indigo-400/50 hover:bg-indigo-500/15 hover:-translate-y-0.5 btn-ripple",
  ghost: "text-slate-400 hover:bg-white/5 hover:text-white",
  danger:
    "border border-rose-500/30 bg-rose-500/10 text-rose-300 hover:border-rose-400/50 hover:bg-rose-500/15 hover:-translate-y-0.5 btn-ripple",
  outline:
    "border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:bg-white/[0.06] hover:text-white",
  success:
    "border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:border-emerald-400/50 hover:bg-emerald-500/15 hover:-translate-y-0.5 btn-ripple-success",
};

const sizes: Record<Size, string> = {
  sm: "px-3.5 py-2 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-sm",
};

type ButtonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  href?: string;
  className?: string;
  loading?: boolean;
  loadingText?: string;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className">;

function RippleLayer() {
  return <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl" aria-hidden="true" />;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  icon,
  href,
  className = "",
  loading = false,
  loadingText,
  disabled,
  type = "button",
  onClick,
  ...rest
}: ButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const isDisabled = disabled || loading;
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
    if (isDisabled) return;
    const btn = ref.current;
    if (btn && variant !== "ghost") {
      const rect = btn.getBoundingClientRect();
      const ripple = document.createElement("span");
      const sizePx = Math.max(rect.width, rect.height);
      ripple.className = "btn-ripple-effect";
      ripple.style.width = ripple.style.height = `${sizePx}px`;
      ripple.style.left = `${e.clientX - rect.left - sizePx / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - sizePx / 2}px`;
      btn.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove());
    }
    onClick?.(e);
  }

  const content = (
    <>
      <RippleLayer />
      {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : icon}
      <span>{loading && loadingText ? loadingText : children}</span>
    </>
  );

  if (href && !isDisabled) {
    return (
      <Link href={href} className={cls}>
        {icon}
        {children}
      </Link>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      className={cls}
      disabled={isDisabled}
      aria-busy={loading}
      onClick={handleClick}
      {...rest}
    >
      {content}
    </button>
  );
}
