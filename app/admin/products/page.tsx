"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { Button, EmptyState, PageHeader, StatCard, StatusBadge } from "@/components/portal";
import type { CatalogProduct } from "@/lib/catalog/types";

interface CategoryOption {
  slug: string;
  name: { fr: string; en: string };
}
interface CollectionOption {
  slug: string;
  name: { fr: string; en: string };
}

const EMPTY_FORM = {
  slug: "",
  sku: "",
  nameFr: "",
  nameEn: "",
  shortFr: "",
  shortEn: "",
  descFr: "",
  descEn: "",
  categorySlug: "",
  collectionSlugs: [] as string[],
  coverImage: "",
  hoverImage: "",
  gallery: "",
  materials: "",
  finishes: "",
  colors: "",
  dimensions: "",
  pricingMode: "quote",
  price: "",
  customizable: true,
  wholesaleAvailable: true,
  featured: false,
  exclusivePreview: false,
  isDemo: true,
  publicationStatus: "draft",
  displayOrder: "0",
};

type FormState = typeof EMPTY_FORM;

export default function AdminProductsPage() {
  const [products, setProducts] = useState<CatalogProduct[]>([]);
  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [collections, setCollections] = useState<CollectionOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [pRes, cRes, colRes] = await Promise.all([
        fetch("/api/admin/catalog/products"),
        fetch("/api/admin/catalog/categories"),
        fetch("/api/admin/catalog/collections"),
      ]);
      const pData = await pRes.json();
      const cData = await cRes.json();
      const colData = await colRes.json();
      setProducts(Array.isArray(pData.products) ? pData.products : []);
      setCategories(Array.isArray(cData.categories) ? cData.categories : []);
      setCollections(Array.isArray(colData.collections) ? colData.collections : []);
    } catch {
      setError("Unable to load the catalogue.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const toForm = (p: CatalogProduct): FormState => ({
    slug: p.slug,
    sku: p.sku,
    nameFr: p.name.fr,
    nameEn: p.name.en,
    shortFr: p.shortDescription.fr,
    shortEn: p.shortDescription.en,
    descFr: p.description.fr,
    descEn: p.description.en,
    categorySlug: p.categorySlug,
    collectionSlugs: p.collectionSlugs,
    coverImage: p.coverImage,
    hoverImage: p.hoverImage,
    gallery: p.gallery.join("\n"),
    materials: p.materials.join(", "),
    finishes: p.finishes.join(", "),
    colors: p.colors.join(", "),
    dimensions: p.dimensions,
    pricingMode: p.pricingMode,
    price: p.price != null ? String(p.price) : "",
    customizable: p.customizable,
    wholesaleAvailable: p.wholesaleAvailable,
    featured: p.featured,
    exclusivePreview: p.exclusivePreview,
    isDemo: p.isDemo,
    publicationStatus: p.publicationStatus,
    displayOrder: String(p.displayOrder),
  });
  const openNew = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
  };

  const openEdit = (p: CatalogProduct) => {
    setEditingId(p.id);
    setForm(toForm(p));
    setShowForm(true);
  };

  const save = async () => {
    setSaving(true);
    setError("");
    const payload = {
      slug: form.slug,
      sku: form.sku,
      name: { fr: form.nameFr, en: form.nameEn },
      shortDescription: { fr: form.shortFr, en: form.shortEn },
      description: { fr: form.descFr, en: form.descEn },
      categorySlug: form.categorySlug,
      collectionSlugs: form.collectionSlugs,
      coverImage: form.coverImage,
      hoverImage: form.hoverImage,
      gallery: form.gallery.split("\n").map((s) => s.trim()).filter(Boolean),
      materials: form.materials.split(",").map((s) => s.trim()).filter(Boolean),
      finishes: form.finishes.split(",").map((s) => s.trim()).filter(Boolean),
      colors: form.colors.split(",").map((s) => s.trim()).filter(Boolean),
      dimensions: form.dimensions,
      pricingMode: form.pricingMode,
      price: form.price ? Number(form.price) : null,
      customizable: form.customizable,
      wholesaleAvailable: form.wholesaleAvailable,
      featured: form.featured,
      exclusivePreview: form.exclusivePreview,
      isDemo: form.isDemo,
      publicationStatus: form.publicationStatus,
      displayOrder: Number(form.displayOrder) || 0,
    };
    try {
      const res = await fetch(
        editingId ? `/api/admin/catalog/products/${editingId}` : "/api/admin/catalog/products",
        {
          method: editingId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setShowForm(false);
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

  const togglePublish = async (p: CatalogProduct) => {
    await fetch(`/api/admin/catalog/products/${p.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug: p.slug,
        name: p.name,
        publicationStatus: p.publicationStatus === "published" ? "draft" : "published",
      }),
    });
    await load();
  };

  const remove = async (p: CatalogProduct) => {
    if (!window.confirm(`Delete product "${p.name.fr}"? This cannot be undone.`)) return;
    await fetch(`/api/admin/catalog/products/${p.id}`, { method: "DELETE" });
    await load();
  };

  const uploadImage = async (file: File) => {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/catalog/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok && data.url) {
        setForm((f) => ({ ...f, coverImage: data.url }));
      } else {
        setError(data.error || "Upload failed");
      }
    } catch {
      setError("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const set = (key: keyof FormState, value: string | boolean | string[]) =>
    setForm((f) => ({ ...f, [key]: value }));
  const published = products.filter((p) => p.publicationStatus === "published").length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Produits"
        description="Gérez le catalogue TURELAX : création, publication, images et tarification."
        actions={
          <Button onClick={openNew} icon={<Plus className="h-4 w-4" />}>
            Nouveau produit
          </Button>
        }
      />

      {error && (
        <p className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Produits" value={String(products.length)} index={0} />
        <StatCard label="Publiés" value={String(published)} index={1} />
        <StatCard label="Brouillons" value={String(products.length - published)} index={2} />
      </div>

      {loading ? (
        <p className="flex items-center gap-2 text-sm text-slate-400">
          <Loader2 className="h-4 w-4 animate-spin" /> Chargement…
        </p>
      ) : products.length === 0 ? (
        <EmptyState title="Aucun produit" description="Créez votre premier produit." />
      ) : (
        <div className="overflow-hidden rounded-xl border border-white/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/[0.03] text-xs uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-4 py-3">Produit</th>
                <th className="px-4 py-3">Référence</th>
                <th className="px-4 py-3">Catégorie</th>
                <th className="px-4 py-3">Statut</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-white/[0.02]">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {p.coverImage && (
                        <img src={p.coverImage} alt="" className="h-10 w-10 rounded object-cover" />
                      )}
                      <div>
                        <p className="font-medium text-slate-100">{p.name.fr}</p>
                        <p className="text-xs text-slate-500">{p.name.en}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-400">{p.sku || "—"}</td>
                  <td className="px-4 py-3 text-slate-400">{p.categorySlug || "—"}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={p.publicationStatus === "published" ? "Published" : "Draft"} />
                    {p.isDemo && (
                      <span className="ml-2 rounded bg-amber-500/15 px-2 py-0.5 text-[10px] text-amber-300">
                        Concept
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => togglePublish(p)}
                        className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-slate-300 hover:border-white/25"
                      >
                        {p.publicationStatus === "published" ? "Dépublier" : "Publier"}
                      </button>
                      <button
                        type="button"
                        onClick={() => openEdit(p)}
                        className="rounded-lg border border-white/10 p-1.5 text-slate-300 hover:border-white/25"
                        aria-label="Modifier"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => remove(p)}
                        className="rounded-lg border border-white/10 p-1.5 text-red-400 hover:border-red-400/40"
                        aria-label="Supprimer"
                      >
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
          <div className="w-full max-w-3xl rounded-2xl border border-white/10 bg-[#12181f] p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-100">
                {editingId ? "Modifier le produit" : "Nouveau produit"}
              </h2>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-lg border border-white/10 p-1.5 text-slate-400"
                aria-label="Fermer"
              >
                ✕
              </button>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs uppercase tracking-wider text-slate-400">Slug *</label>
                <input className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-100" value={form.slug} onChange={(e) => set("slug", e.target.value)} />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-wider text-slate-400">Référence (SKU)</label>
                <input className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-100" value={form.sku} onChange={(e) => set("sku", e.target.value)} />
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
                <textarea className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-100" rows={2} value={form.shortFr} onChange={(e) => set("shortFr", e.target.value)} />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs uppercase tracking-wider text-slate-400">Description courte (EN)</label>
                <textarea className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-100" rows={2} value={form.shortEn} onChange={(e) => set("shortEn", e.target.value)} />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-wider text-slate-400">Catégorie</label>
                <select className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-100" value={form.categorySlug} onChange={(e) => set("categorySlug", e.target.value)}>
                  <option value="">—</option>
                  {categories.map((c) => (
                    <option key={c.slug} value={c.slug}>{c.name.fr}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-wider text-slate-400">Ordre d'affichage</label>
                <input type="number" className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-100" value={form.displayOrder} onChange={(e) => set("displayOrder", e.target.value)} />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs uppercase tracking-wider text-slate-400">Collections</label>
                <div className="flex flex-wrap gap-2">
                  {collections.map((c) => {
                    const active = form.collectionSlugs.includes(c.slug);
                    return (
                      <button
                        key={c.slug}
                        type="button"
                        onClick={() =>
                          set(
                            "collectionSlugs",
                            active
                              ? form.collectionSlugs.filter((s) => s !== c.slug)
                              : [...form.collectionSlugs, c.slug]
                          )
                        }
                        className={`rounded-full border px-3 py-1.5 text-xs ${
                          active ? "border-violet-400 bg-violet-500/20 text-violet-200" : "border-white/10 text-slate-300"
                        }`}
                      >
                        {c.name.fr}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-wider text-slate-400">Image de couverture (URL)</label>
                <input className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-100" value={form.coverImage} onChange={(e) => set("coverImage", e.target.value)} />
                <label className="mt-2 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-slate-300 hover:border-white/25">
                  {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <span>📤</span>}
                  Téléverser une image
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) uploadImage(f);
                    }}
                  />
                </label>
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-wider text-slate-400">Image au survol (URL)</label>
                <input className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-100" value={form.hoverImage} onChange={(e) => set("hoverImage", e.target.value)} />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs uppercase tracking-wider text-slate-400">Galerie (une URL par ligne)</label>
                <textarea className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-100" rows={3} value={form.gallery} onChange={(e) => set("gallery", e.target.value)} />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-wider text-slate-400">Matières (séparées par des virgules)</label>
                <input className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-100" value={form.materials} onChange={(e) => set("materials", e.target.value)} />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-wider text-slate-400">Dimensions</label>
                <input className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-100" value={form.dimensions} onChange={(e) => set("dimensions", e.target.value)} />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-wider text-slate-400">Mode de tarification</label>
                <select className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-100" value={form.pricingMode} onChange={(e) => set("pricingMode", e.target.value)}>
                  <option value="quote">Prix sur devis</option>
                  <option value="fixed">Prix fixe</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-wider text-slate-400">Prix (EUR, si fixe)</label>
                <input type="number" className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-100" value={form.price} onChange={(e) => set("price", e.target.value)} />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-wider text-slate-400">Statut</label>
                <select className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-100" value={form.publicationStatus} onChange={(e) => set("publicationStatus", e.target.value)}>
                  <option value="draft">Brouillon</option>
                  <option value="published">Publié</option>
                </select>
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                {(
                  [
                    ["customizable", "Personnalisable"],
                    ["wholesaleAvailable", "Pro"],
                    ["featured", "Sélection"],
                    ["exclusivePreview", "Exclusif"],
                    ["isDemo", "Concept (démonstration)"],
                  ] as [keyof FormState, string][]
                ).map(([key, label]) => (
                  <label key={key} className="flex items-center gap-2 text-xs text-slate-300">
                    <input
                      type="checkbox"
                      checked={Boolean(form[key])}
                      onChange={(e) => set(key, e.target.checked)}
                      className="accent-violet-500"
                    />
                    {label}
                  </label>
                ))}
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <Button variant="secondary" onClick={() => setShowForm(false)}>
                Annuler
              </Button>
              <Button onClick={save} loading={saving} loadingText="Enregistrement…">
                Enregistrer
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}