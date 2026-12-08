"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { Button, EmptyState, PageHeader, StatusBadge } from "@/components/portal";
import type { CatalogCategory } from "@/lib/catalog/types";

const EMPTY = {
  slug: "",
  nameFr: "",
  nameEn: "",
  shortFr: "",
  shortEn: "",
  coverImage: "",
  displayOrder: "0",
  visible: true,
  featured: false,
};
type FormState = typeof EMPTY;

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<CatalogCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState<FormState>(EMPTY);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/catalog/categories");
      const data = await res.json();
      setCategories(Array.isArray(data.categories) ? data.categories : []);
    } catch {
      setError("Unable to load categories.");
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
      shortDescription: { fr: form.shortFr, en: form.shortEn },
      coverImage: form.coverImage,
      displayOrder: Number(form.displayOrder) || 0,
      visible: form.visible,
      featured: form.featured,
    };
    try {
      const res = await fetch(
        editingId ? `/api/admin/catalog/categories/${editingId}` : "/api/admin/catalog/categories",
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

  const edit = (c: CatalogCategory) => {
    setEditingId(c.id);
    setForm({
      slug: c.slug,
      nameFr: c.name.fr,
      nameEn: c.name.en,
      shortFr: c.shortDescription.fr,
      shortEn: c.shortDescription.en,
      coverImage: c.coverImage,
      displayOrder: String(c.displayOrder),
      visible: c.visible,
      featured: c.featured,
    });
    setShowForm(true);
  };

  const patch = async (c: CatalogCategory, extra: Record<string, unknown>) => {
    await fetch(`/api/admin/catalog/categories/${c.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug: c.slug,
        name: c.name,
        visible: c.visible,
        displayOrder: c.displayOrder,
        ...extra,
      }),
    });
    await load();
  };

  const remove = async (c: CatalogCategory) => {
    if (!window.confirm(`Supprimer la catégorie "${c.name.fr}" ?`)) return;
    const res = await fetch(`/api/admin/catalog/categories/${c.id}`, { method: "DELETE" });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Delete failed");
    }
    await load();
  };
  return (
    <div className="space-y-6">
      <PageHeader
        title="Catégories"
        description="Organisez les catégories du catalogue TURELAX."
        actions={
          <Button
            onClick={() => {
              setEditingId(null);
              setForm(EMPTY);
              setShowForm(true);
            }}
            icon={<Plus className="h-4 w-4" />}
          >
            Nouvelle catégorie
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
      ) : categories.length === 0 ? (
        <EmptyState title="Aucune catégorie" description="Créez votre première catégorie." />
      ) : (
        <div className="overflow-hidden rounded-xl border border-white/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/[0.03] text-xs uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-4 py-3">Catégorie</th>
                <th className="px-4 py-3">Slug</th>
                <th className="px-4 py-3">Ordre</th>
                <th className="px-4 py-3">Visibilité</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {categories.map((c) => (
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
                  <td className="px-4 py-3 text-slate-400">{c.displayOrder}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={c.visible ? "Published" : "Draft"} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button type="button" onClick={() => patch(c, { displayOrder: c.displayOrder - 1 })} className="rounded-lg border border-white/10 px-2 py-1.5 text-xs text-slate-300 hover:border-white/25" aria-label="Monter">↑</button>
                      <button type="button" onClick={() => patch(c, { displayOrder: c.displayOrder + 1 })} className="rounded-lg border border-white/10 px-2 py-1.5 text-xs text-slate-300 hover:border-white/25" aria-label="Descendre">↓</button>
                      <button type="button" onClick={() => patch(c, { visible: !c.visible })} className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-slate-300 hover:border-white/25">
                        {c.visible ? "Masquer" : "Afficher"}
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
              {editingId ? "Modifier la catégorie" : "Nouvelle catégorie"}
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
                <label className="mb-1 block text-xs uppercase tracking-wider text-slate-400">Description courte (FR)</label>
                <textarea rows={2} className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-100" value={form.shortFr} onChange={(e) => set("shortFr", e.target.value)} />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs uppercase tracking-wider text-slate-400">Description courte (EN)</label>
                <textarea rows={2} className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-100" value={form.shortEn} onChange={(e) => set("shortEn", e.target.value)} />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs uppercase tracking-wider text-slate-400">Image de couverture (URL)</label>
                <input className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-100" value={form.coverImage} onChange={(e) => set("coverImage", e.target.value)} />
              </div>
              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2 text-xs text-slate-300">
                  <input type="checkbox" checked={form.visible} onChange={(e) => set("visible", e.target.checked)} className="accent-violet-500" />
                  Visible
                </label>
                <label className="flex items-center gap-2 text-xs text-slate-300">
                  <input type="checkbox" checked={form.featured} onChange={(e) => set("featured", e.target.checked)} className="accent-violet-500" />
                  Mise en avant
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