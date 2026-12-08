"use client";

import { useMemo, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronUp, ChevronsUpDown, ChevronLeft, ChevronRight } from "lucide-react";
import EmptyState from "./EmptyState";
import { TableSkeleton } from "./Skeleton";
import SearchFilterBar from "./SearchFilterBar";

export type Column<T> = {
  key: string;
  label: string;
  className?: string;
  sortable?: boolean;
  render?: (row: T) => ReactNode;
};

type DataTableProps<T extends Record<string, unknown>> = {
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  emptyMessage?: string;
  emptyTitle?: string;
  emptyAction?: ReactNode;
  onRowHref?: (row: T) => string | undefined;
  searchable?: boolean;
  searchPlaceholder?: string;
  searchKeys?: (keyof T)[];
  pageSize?: number;
  loading?: boolean;
  filters?: string[];
  activeFilter?: string;
  onFilterChange?: (filter: string) => void;
};

export default function DataTable<T extends Record<string, unknown>>({
  columns,
  rows,
  rowKey,
  emptyMessage = "No records found.",
  emptyTitle = "No results",
  emptyAction,
  searchable = false,
  searchPlaceholder = "Search table...",
  searchKeys,
  pageSize = 10,
  loading = false,
  filters,
  activeFilter,
  onFilterChange,
}: DataTableProps<T>) {
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let data = [...rows];
    if (search.trim()) {
      const q = search.toLowerCase();
      data = data.filter((row) => {
        const keys = searchKeys ?? (Object.keys(row) as (keyof T)[]);
        return keys.some((k) => String(row[k] ?? "").toLowerCase().includes(q));
      });
    }
    if (sortKey) {
      data.sort((a, b) => {
        const av = String(a[sortKey] ?? "");
        const bv = String(b[sortKey] ?? "");
        const cmp = av.localeCompare(bv, undefined, { numeric: true });
        return sortDir === "asc" ? cmp : -cmp;
      });
    }
    return data;
  }, [rows, search, sortKey, sortDir, searchKeys]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  function toggleSort(key: string) {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("asc");
    }
  }

  if (loading) return <TableSkeleton rows={5} />;

  return (
    <div className="space-y-4">
      {(searchable || filters?.length) && (
        <SearchFilterBar
          placeholder={searchPlaceholder}
          search={search}
          onSearchChange={(v) => {
            setSearch(v);
            setPage(1);
          }}
          filters={filters}
          activeFilter={activeFilter}
          onFilterChange={onFilterChange}
          loading={loading}
        />
      )}

      {filtered.length === 0 ? (
        <EmptyState
          title={search ? "No matching results" : emptyTitle}
          description={search ? `Nothing matches "${search}". Try different keywords.` : emptyMessage}
          action={emptyAction}
        />
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#171F33]/90 to-[#131A2B]/85 backdrop-blur-xl md:block">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/[0.07] bg-white/[0.02]">
                    {columns.map((col) => (
                      <th
                        key={col.key}
                        className={`px-6 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 ${col.className ?? ""}`}
                      >
                        {col.sortable !== false ? (
                          <button
                            type="button"
                            onClick={() => toggleSort(col.key)}
                            className="inline-flex items-center gap-1 transition hover:text-violet-400"
                          >
                            {col.label}
                            {sortKey === col.key ? (
                              sortDir === "asc" ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />
                            ) : (
                              <ChevronsUpDown className="h-3.5 w-3.5 opacity-40" />
                            )}
                          </button>
                        ) : (
                          col.label
                        )}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {paginated.map((row, i) => (
                    <motion.tr
                      key={rowKey(row)}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: Math.min(i * 0.04, 0.4) }}
                      className="border-b border-white/[0.04] transition-colors last:border-0 hover:bg-violet-500/[0.05]"
                    >
                      {columns.map((col) => (
                        <td key={col.key} className={`px-6 py-4 text-slate-300 ${col.className ?? ""}`}>
                          {col.render ? col.render(row) : String(row[col.key] ?? "")}
                        </td>
                      ))}
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile cards */}
          <div className="space-y-3 md:hidden">
            {paginated.map((row, i) => (
              <motion.div
                key={rowKey(row)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#171F33]/90 to-[#131A2B]/85 p-4 transition hover:border-violet-500/25"
              >
                {columns.map((col) => (
                  <div key={col.key} className="flex items-start justify-between gap-3 border-b border-white/[0.04] py-2 last:border-0">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">{col.label}</span>
                    <span className="text-right text-sm text-slate-200">
                      {col.render ? col.render(row) : String(row[col.key] ?? "")}
                    </span>
                  </div>
                ))}
              </motion.div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3">
              <p className="text-xs text-slate-500">
                Showing {(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, filtered.length)} of {filtered.length}
              </p>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="rounded-lg p-2 text-slate-400 transition hover:bg-white/5 hover:text-white disabled:opacity-40"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="px-2 text-xs font-semibold text-slate-400">
                  {currentPage} / {totalPages}
                </span>
                <button
                  type="button"
                  disabled={currentPage >= totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  className="rounded-lg p-2 text-slate-400 transition hover:bg-white/5 hover:text-white disabled:opacity-40"
                  aria-label="Next page"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
