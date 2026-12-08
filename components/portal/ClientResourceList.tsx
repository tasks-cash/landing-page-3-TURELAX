"use client";

import PortalPageShell from "@/components/portal/PortalPageShell";
import { EmptyState, StatusBadge } from "@/components/portal";
import { useClientResource } from "@/lib/hooks/useClientResource";
import { clientApi } from "@/lib/client/api";

type Item = Record<string, unknown>;

function ResourceCard({ item, fields }: { item: Item; fields: { label: string; key: string }[] }) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#171F33]/90 to-[#131A2B]/85 p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-semibold text-white">{String(item.title || item.name || item.id || "Item")}</h3>
        {item.status ? <StatusBadge status={String(item.status)} /> : null}
      </div>
      <dl className="mt-4 space-y-2">
        {fields.map((f) =>
          item[f.key] != null && item[f.key] !== "" ? (
            <div key={f.key} className="flex justify-between gap-4 text-xs">
              <dt className="text-slate-500">{f.label}</dt>
              <dd className="text-right font-medium text-slate-300">{String(item[f.key])}</dd>
            </div>
          ) : null
        )}
      </dl>
    </div>
  );
}

type ClientResourceListProps = {
  title: string;
  description: string;
  fetchKey: keyof typeof clientApi;
  dataKey: string;
  fields: { label: string; key: string }[];
  emptyTitle?: string;
};

export default function ClientResourceList({
  title,
  description,
  fetchKey,
  dataKey,
  fields,
  emptyTitle = "No items yet",
}: ClientResourceListProps) {
  const { data, loading, error } = useClientResource(async () => {
    const fn = clientApi[fetchKey] as () => Promise<Record<string, unknown>>;
    return fn();
  }, [fetchKey]);

  const items = ((data as Record<string, unknown>)?.[dataKey] as Item[]) ?? [];

  return (
    <PortalPageShell title={title} description={description} badge={`${items.length} total`} loading={loading} error={error}>
      {items.length === 0 ? (
        <EmptyState title={emptyTitle} description="Items will appear here once available." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <ResourceCard key={String(item.id || item._id)} item={item} fields={fields} />
          ))}
        </div>
      )}
    </PortalPageShell>
  );
}
