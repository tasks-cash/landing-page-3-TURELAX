"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

const STORAGE_KEY = "turelax_favorites";

export function readFavorites(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const ids: string[] = raw ? JSON.parse(raw) : [];
    return Array.isArray(ids) ? ids : [];
  } catch {
    return [];
  }
}

export function writeFavorites(ids: string[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    window.dispatchEvent(new CustomEvent("turelax:favorites-changed"));
  } catch {
    /* storage unavailable — favorites stay session-local */
  }
}

export default function FavoriteButton({
  productSlug,
  label = "Favoris",
  className = "",
}: {
  productSlug: string;
  label?: string;
  className?: string;
}) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(readFavorites().includes(productSlug));
    const onChange = () => setActive(readFavorites().includes(productSlug));
    window.addEventListener("turelax:favorites-changed", onChange);
    return () => window.removeEventListener("turelax:favorites-changed", onChange);
  }, [productSlug]);

  const toggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const ids = readFavorites();
    const next = ids.includes(productSlug)
      ? ids.filter((id) => id !== productSlug)
      : [...ids, productSlug];
    writeFavorites(next);
    setActive(next.includes(productSlug));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      aria-pressed={active}
      className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 ${
        active
          ? "border-sand bg-sand/20 text-sand-deep"
          : "border-black/10 bg-white/90 text-ink hover:border-ink"
      } ${className}`}
    >
      <Heart
        className="h-[16px] w-[16px]"
        strokeWidth={1.6}
        fill={active ? "currentColor" : "none"}
      />
    </button>
  );
}