"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { EmptyState, PageHeader, StatCard, StatusBadge } from "@/components/portal";

interface AdminRequest {
  id: string;
  kind: "request" | "contact";
  type: string;
  status: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  category: string;
  productRef: string;
  quantity: string;
  dimensions: string;
  materials: string;
  colorFinish: string;
  destination: string;
  requirements: string;
  source: string;
  internalNote: string;
  createdAt: string | null;
}

const TYPE_LABELS: Record<string, string> = {
  quote: "Devis",
  custom: "Sur mesure",
  wholesale: "Professionnel",
  product_inquiry: "Produit",
  contact: "Contact",
};

export default function AdminRequestsPage() {
  const [requests, setRequests] = useState<AdminRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<AdminRequest | null>(null);
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/requests");
      const data = await res.json();
      const all = [...(data.requests ?? []), ...(data.contacts ?? [])] as AdminRequest[];
      all.sort((a, b) => String(b.createdAt ?? "").localeCompare(String(a.createdAt ?? "")));
      setRequests(all);
    } catch {
      setError("Unable to load requests.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const filtered =
    filter === "all"
      ? requests
      : filter === "NEW" || filter === "IN_REVIEW" || filter === "REPLIED" || filter === "CLOSED"
        ? requests.filter((r) => r.status === filter)
        : requests.filter((r) => r.type === filter);

  const newCount = requests.filter((r) => r.status === "NEW").length;
  const quoteCount = requests.filter((r) => r.type !== "contact").length;

  const updateStatus = async (r: AdminRequest, status: string) => {
    setSaving(true);
    try {
      await fetch(`/api/admin/requests/${r.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: r.kind, status }),
      });
      await load();
      setSelected((s) => (s && s.id === r.id ? { ...s, status } : s));
    } finally {
      setSaving(false);
    }
  };

  const saveNote = async () => {
    if (!selected) return;
    setSaving(true);
    try {
      await fetch(`/api/admin/requests/${selected.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: selected.kind, internalNote: note }),
      });
      await load();
    } finally {
      setSaving(false);
    }
  };
  return (
    <div className="space-y-6">
      <PageHeader
        title="Demandes"
        description="Devis, sur-mesure, professionnel et contacts clients."
      />

      {error && (
        <p className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Demandes" value={String(requests.length)} index={0} />
        <StatCard label="Nouvelles" value={String(newCount)} index={1} />
        <StatCard label="Devis & sur-mesure" value={String(quoteCount)} index={2} />
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          ["all", "Toutes"],
          ["NEW", "Nouvelles"],
          ["IN_REVIEW", "En cours"],
          ["REPLIED", "Traitées"],
          ["CLOSED", "Clôturées"],
          ["quote", "Devis"],
          ["custom", "Sur mesure"],
          ["wholesale", "Professionnel"],
          ["contact", "Contact"],
        ].map(([value, label]) => (
          <button
            key={value}
            type="button"
            onClick={() => setFilter(value)}
            className={`rounded-full border px-4 py-1.5 text-xs font-medium transition ${
              filter === value
                ? "border-violet-400 bg-violet-500/20 text-violet-200"
                : "border-white/10 text-slate-300 hover:border-white/25"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="flex items-center gap-2 text-sm text-slate-400">
          <Loader2 className="h-4 w-4 animate-spin" /> Chargement…
        </p>
      ) : filtered.length === 0 ? (
        <EmptyState title="Aucune demande" description="Les demandes clients apparaîtront ici." />
      ) : (
        <div className="overflow-hidden rounded-xl border border-white/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/[0.03] text-xs uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-4 py-3">Client</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Réf.</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Statut</th>
                <th className="px-4 py-3 text-right">Détail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {filtered.map((r) => (
                <tr key={`${r.kind}-${r.id}`} className="hover:bg-white/[0.02]">
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-100">{r.name}</p>
                    <p className="text-xs text-slate-500">{r.email}</p>
                  </td>
                  <td className="px-4 py-3 text-slate-400">{TYPE_LABELS[r.type] ?? r.type}</td>
                  <td className="px-4 py-3 text-slate-400">{r.productRef || "—"}</td>
                  <td className="px-4 py-3 text-slate-400">
                    {r.createdAt ? new Date(r.createdAt).toLocaleDateString("fr-FR") : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={r.status === "NEW" ? "Pending" : r.status === "CLOSED" ? "Archived" : "In Review"} />
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        setSelected(r);
                        setNote(r.internalNote);
                      }}
                      className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-slate-300 hover:border-white/25"
                    >
                      Ouvrir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/60 p-4">
          <div className="w-full max-w-2xl rounded-2xl border border-white/10 bg-[#12181f] p-6">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-lg font-semibold text-slate-100">{selected.name}</h2>
                <p className="text-sm text-slate-400">
                  {TYPE_LABELS[selected.type] ?? selected.type} — {selected.email}
                  {selected.phone ? ` — ${selected.phone}` : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg border border-white/10 p-1.5 text-slate-400"
                aria-label="Fermer"
              >
                ✕
              </button>
            </div>

            <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
              {[
                ["Entreprise", selected.company],
                ["Catégorie", selected.category],
                ["Référence produit", selected.productRef],
                ["Quantité", selected.quantity],
                ["Dimensions", selected.dimensions],
                ["Matières", selected.materials],
                ["Coloris / finition", selected.colorFinish],
                ["Destination", selected.destination],
                ["Source", selected.source],
              ].map(([label, value]) =>
                value ? (
                  <div key={label}>
                    <dt className="text-[11px] font-bold tracking-[0.14em] text-slate-500 uppercase">{label}</dt>
                    <dd className="mt-1 text-slate-200">{value}</dd>
                  </div>
                ) : null
              )}
            </dl>

            {selected.requirements && (
              <div className="mt-4">
                <p className="text-[11px] font-bold tracking-[0.14em] text-slate-500 uppercase">Demande</p>
                <p className="mt-1 whitespace-pre-wrap text-sm text-slate-200">{selected.requirements}</p>
              </div>
            )}

            <div className="mt-5">
              <p className="text-[11px] font-bold tracking-[0.14em] text-slate-500 uppercase">Statut</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {["NEW", "IN_REVIEW", "REPLIED", "CLOSED"].map((s) => (
                  <button
                    key={s}
                    type="button"
                    disabled={saving}
                    onClick={() => updateStatus(selected, s)}
                    className={`rounded-full border px-4 py-1.5 text-xs ${
                      selected.status === s
                        ? "border-violet-400 bg-violet-500/20 text-violet-200"
                        : "border-white/10 text-slate-300 hover:border-white/25"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <p className="text-[11px] font-bold tracking-[0.14em] text-slate-500 uppercase">Note interne</p>
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="mt-2 w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-100"
              />
              <button
                type="button"
                onClick={saveNote}
                disabled={saving}
                className="mt-2 rounded-lg border border-white/10 px-4 py-2 text-xs text-slate-200 hover:border-white/25"
              >
                {saving ? "Enregistrement…" : "Enregistrer la note"}
              </button>
            </div>

            <p className="mt-5 text-xs text-slate-500">
              Réponse client par e-mail :{" "}
              <a href={`mailto:${selected.email}`} className="text-violet-300 underline">
                {selected.email}
              </a>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}