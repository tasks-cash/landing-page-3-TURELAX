"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Eye, FolderKanban, Hammer, SearchCheck } from "lucide-react";
import {
  DataTable,
  PageHeader,
  ProgressBar,
  SearchFilterBar,
  StatCard,
  StatusBadge,
} from "@/components/portal";
import type { Column } from "@/components/portal";
import { adminApi } from "@/lib/admin/api";
import { useAdminResource } from "@/lib/hooks/useAdminResource";

type AdminProject = {
  id: string;
  name: string;
  client: string;
  status: string;
  progress: number;
  deadline: string;
  team: string[];
};

const filters = ["All", "Planning", "Design", "Development", "Review", "Delivered"];

const teamInitials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("");

export default function AdminProjectsPage() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const { data, loading, error } = useAdminResource(() => adminApi.getProjects(), []);

  const allProjects = (data?.projects ?? []) as AdminProject[];

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allProjects.filter((p) => {
      const matchesFilter = activeFilter === "All" || p.status === activeFilter;
      const matchesSearch =
        q === "" || p.name.toLowerCase().includes(q) || p.client.toLowerCase().includes(q);
      return matchesFilter && matchesSearch;
    });
  }, [allProjects, search, activeFilter]);

  const inDevelopment = allProjects.filter((p) => p.status === "Development").length;
  const inReview = allProjects.filter((p) => p.status === "Review").length;
  const delivered = allProjects.filter((p) => p.status === "Delivered").length;

  const columns: Column<AdminProject>[] = [
    {
      key: "name",
      label: "Project",
      render: (p) => (
        <div className="min-w-0">
          <p className="font-semibold text-white">{p.name}</p>
          <p className="mt-0.5 font-mono text-[11px] uppercase text-slate-600">{p.id.slice(-8)}</p>
        </div>
      ),
    },
    { key: "client", label: "Client", render: (p) => <span className="text-slate-300">{p.client}</span> },
    { key: "status", label: "Status", render: (p) => <StatusBadge status={p.status} /> },
    {
      key: "progress",
      label: "Progress",
      render: (p) => (
        <div className="flex w-32 items-center gap-2.5">
          <ProgressBar value={p.progress} size="sm" className="flex-1" />
          <span className="text-xs font-semibold text-slate-400">{p.progress}%</span>
        </div>
      ),
    },
    { key: "deadline", label: "Deadline", render: (p) => <span className="text-slate-400">{p.deadline || "—"}</span> },
    {
      key: "team",
      label: "Team",
      render: (p) => (
        <div className="flex -space-x-2">
          {(p.team || []).slice(0, 3).map((member) => (
            <span
              key={member}
              title={member}
              className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#131A2B] bg-gradient-to-br from-violet-500 to-purple-700 text-[9px] font-bold text-white"
            >
              {teamInitials(member)}
            </span>
          ))}
        </div>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      className: "text-right",
      render: (p) => (
        <Link
          href={`/admin/projects/${p.id}`}
          aria-label={`View ${p.name}`}
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.07] text-slate-500 transition hover:border-violet-500/40 hover:text-violet-300"
        >
          <Eye className="h-3.5 w-3.5" />
        </Link>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Projects"
        badge={`${allProjects.length} total`}
        description="Track all client projects, progress and deadlines."
      />

      {error && (
        <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</p>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <StatCard label="Total Projects" value={String(allProjects.length)} icon={<FolderKanban className="h-5 w-5" />} accent="violet" index={0} />
        <StatCard label="In Development" value={String(inDevelopment)} icon={<Hammer className="h-5 w-5" />} accent="cyan" index={1} />
        <StatCard label="In Review" value={String(inReview)} icon={<SearchCheck className="h-5 w-5" />} accent="amber" index={2} />
        <StatCard label="Delivered" value={String(delivered)} icon={<CheckCircle2 className="h-5 w-5" />} accent="emerald" index={3} />
      </div>

      <SearchFilterBar
        placeholder="Search projects or clients..."
        filters={filters}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        search={search}
        onSearchChange={setSearch}
      />

      <DataTable<AdminProject>
        columns={columns}
        rows={rows}
        rowKey={(p) => p.id}
        loading={loading}
        emptyMessage="No projects found."
      />
    </div>
  );
}
