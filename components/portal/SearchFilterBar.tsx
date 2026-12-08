"use client";

import { Search, SlidersHorizontal, Loader2 } from "lucide-react";

type SearchFilterBarProps = {
  placeholder?: string;
  filters?: string[];
  activeFilter?: string;
  onFilterChange?: (filter: string) => void;
  search?: string;
  onSearchChange?: (value: string) => void;
  className?: string;
  loading?: boolean;
};

export default function SearchFilterBar({
  placeholder = "Search...",
  filters,
  activeFilter,
  onFilterChange,
  search,
  onSearchChange,
  className = "",
  loading = false,
}: SearchFilterBarProps) {
  return (
    <div className={`flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between ${className}`}>
      <div className="relative w-full lg:max-w-sm">
        {loading ? (
          <Loader2 className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-indigo-400" />
        ) : (
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
        )}
        <input
          type="search"
          value={search}
          onChange={(e) => onSearchChange?.(e.target.value)}
          placeholder={placeholder}
          aria-label="Search"
          className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-slate-600 backdrop-blur-sm transition-all duration-300 focus:border-violet-400/40 focus:outline-none focus:ring-2 focus:ring-violet-400/15 focus:shadow-[0_0_24px_rgba(167,139,250,0.08)]"
        />
      </div>
      {filters && filters.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
          <SlidersHorizontal className="hidden h-4 w-4 shrink-0 text-slate-600 sm:block" />
          {filters.map((f) => {
            const active = f === activeFilter;
            return (
              <button
                key={f}
                type="button"
                onClick={() => onFilterChange?.(f)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-300 ${
                  active
                    ? "border border-violet-400/35 bg-violet-500/12 text-violet-200 shadow-[0_0_20px_rgba(167,139,250,0.15)]"
                    : "border border-white/[0.08] bg-white/[0.03] text-slate-400 hover:border-white/15 hover:text-white hover:shadow-[0_0_16px_rgba(255,255,255,0.04)]"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
