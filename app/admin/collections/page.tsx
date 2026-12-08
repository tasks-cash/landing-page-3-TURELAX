"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { Button, EmptyState, PageHeader, StatusBadge } from "@/components/portal";
import type { CatalogCollection } from "@/lib/catalog/types";

const EMPTY = {
  slug: "",
  nameFr: "",
  nameEn: "",
  introFr: "",
  introEn: "",
  storyFr: "",
  storyEn: "",
  coverImage: "",
  displayOrder: "0",
  featured: false,
  exclusivePreview: false,
  published: true,
};
type FormState = typeof EMPTY;

export default function AdminCollectionsPage() {
  const [collections, setCollections] = useState<CatalogCollection[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState<FormState>(EMPTY);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/catalog/collections");
      const data = await res.json();
      setCollections(Array.isArray(data.collections) ? data.collections : []);
    } catch {
      setError("Unable to load collections.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const set = (key: keyof FormState, value: string | boolean) =>
    setForm((f) => ({ ...f, [key]: value }));

  const save = async () => {
    setSaving(true);
    setError("");
    const payload = {
      slug: form.slug,
      name: { fr: form.nameFr, en: form.nameEn },
      intro: { fr: form.introFr, en: form.introEn },
      story: { fr: form.storyFr, en: form.storyEn },
      coverImage: form.coverImage,
      displayOrder: Number(form.displayOrder) || 0,
      featured: form.featured,
      exclusivePreview: form.exclusivePreview,
      published: form.published,
    };
    try {
      const res = await fetch(
        editingId ? `/api/admin/catalog/collections/${editingId}` : "/api/admin/catalog/collections",
        {
          method: editingId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setShowForm(false);
        setForm(EMPTY);
        setEditingId(null);
        await load();
      } else {
        setError(data.error || "Save failed");
      }
    } catch {
      setError("Save failed");
    } finally {
      setSaving(false);
    }
  };

  const edit = (c: CatalogCollection) => {
    setEditingId(c.id);
    setForm({
      slug: c.slug,
      nameFr: c.name.fr,
      nameEn: c.name.en,
      introFr: c.intro.fr,
      introEn: c.intro.en,
      storyFr: c.story.fr,
      storyEn: c.story.en,
      coverImage: c.coverImage,
      displayOrder: String(c.displayOrder),
      featured: c.featured,
      exclusivePreview: c.exclusivePreview,
      published: c.published,
    });
    setShowForm(true);
  };

  const patch = async (c: CatalogCollection, extra: Record<string, unknown>) => {
    await fetch(`/api/admin/catalog/collections/${c.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug: c.slug,
        name: c.name,
        published: c.published,
        displayOrder: c.displayOrder,
        ...extra,
      }),
    });
    await load();
  };

  const remove = async (c: CatalogCollection) => {
    if (!window.confirm(`Supprimer la collection "${c.name.fr}" ?`)) return;
    await fetch(`/api/admin/catalog/collections/${c.id}`, { method: "DELETE" });
    await load();
  };
  return (
    <div className="space-y-6">
      <PageHeader
        title="Collections"
        description="Composez les collections éditoriales TURELAX. Les produits sont rattachés depuis l'éditeur de produit."
        actions={
          <Button
            onClick={() => {
              setEditingId(null);
              setForm(EMPTY);
              setShowForm(true);
            }}
            icon={<Plus className="h-4 w-4" />}
          >
            Nouvelle collection
          </Button>
        }
      />

      {error && (
        <p className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>
      )}

      {loading ? (
        <p className="flex items-center gap-2 text-sm text-slate-400">
          <Loader2 className="h-4 w-4 animate-spin" /> Chargement…
        </p>
      ) : collections.length === 0 ? (
        <EmptyState title="Aucune collection" description="Créez votre première collection." />
      ) : (
        <div className="overflow-hidden rounded-xl border border-white/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/[0.03] text-xs uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-4 py-3">Collection</th>
                <th className="px-4 py-3">Slug</th>
                <th className="px-4 py-3">Statut</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {collections.map((c) => (
                <tr key={c.id} className="hover:bg-white/[0.02]">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {c.coverImage && (
                        <img src={c.coverImage} alt="" className="h-9 w-9 rounded object-cover" />
                      )}
                      <div>
                        <p className="font-medium text-slate-100">{c.name.fr}</p>
                        <p className="text-xs text-slate-500">{c.name.en}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-400">{c.slug}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={c.published ? "Published" : "Draft"} />
                    {c.featured && (
                      <span className="ml-2 rounded bg-violet-500/15 px-2 py-0.5 text-[10px] text-violet-300">Sélection</span>
                    )}
                    {c.exclusivePreview && (
                      <span className="ml-2 rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-300">Exclusif</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button type="button" onClick={() => patch(c, { published: !c.published })} className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-slate-300 hover:border-white/25">
                        {c.published ? "Dépublier" : "Publier"}
                      </button>
                      <button type="button" onClick={() => edit(c)} className="rounded-lg border border-white/10 p-1.5 text-slate-300 hover:border-white/25" aria-label="Modifier">
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button type="button" onClick={() => remove(c)} className="rounded-lg border border-white/10 p-1.5 text-red-400 hover:border-red-400/40" aria-label="Supprimer">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/60 p-4">
          <div className="w-full max-w-xl rounded-2xl border border-white/10 bg-[#12181f] p-6">
            <h2 className="text-lg font-semibold text-slate-100">
              {editingId ? "Modifier la collection" : "Nouvelle collection"}
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs uppercase tracking-wider text-slate-400">Slug *</label>
                <input className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-100" value={form.slug} onChange={(e) => set("slug", e.target.value)} />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-wider text-slate-400">Ordre</label>
                <input type="number" className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-100" value={form.displayOrder} onChange={(e) => set("displayOrder", e.target.value)} />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-wider text-slate-400">Nom (FR) *</label>
                <input className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-100" value={form.nameFr} onChange={(e) => set("nameFr", e.target.value)} />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-wider text-slate-400">Nom (EN)</label>
                <input className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-100" value={form.nameEn} onChange={(e) => set("nameEn", e.target.value)} />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs uppercase tracking-wider text-slate-400">Introduction (FR)</label>
                <textarea rows={2} className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-100" value={form.introFr} onChange={(e) => set("introFr", e.target.value)} />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs uppercase tracking-wider text-slate-400">Histoire de la collection (FR)</label>
                <textarea rows={3} className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-100" value={form.storyFr} onChange={(e) => set("storyFr", e.target.value)} />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs uppercase tracking-wider text-slate-400">Image de couverture (URL)</label>
                <input className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-100" value={form.coverImage} onChange={(e) => set("coverImage", e.target.value)} />
              </div>
              <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
                <label className="flex items-center gap-2 text-xs text-slate-300">
                  <input type="checkbox" checked={form.published} onChange={(e) => set("published", e.target.checked)} className="accent-violet-500" />
                  Publiée
                </label>
                <label className="flex items-center gap-2 text-xs text-slate-300">
                  <input type="checkbox" checked={form.featured} onChange={(e) => set("featured", e.target.checked)} className="accent-violet-500" />
                  Sélection
                </label>
                <label className="flex items-center gap-2 text-xs text-slate-300">
                  <input type="checkbox" checked={form.exclusivePreview} onChange={(e) => set("exclusivePreview", e.target.checked)} className="accent-violet-500" />
                  Aperçu exclusif
                </label>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <Button variant="secondary" onClick={() => setShowForm(false)}>Annuler</Button>
              <Button onClick={save} loading={saving} loadingText="Enregistrement…">Enregistrer</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}