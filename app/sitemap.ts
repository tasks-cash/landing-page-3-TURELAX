import type { MetadataRoute } from "next";
import { site } from "@/lib/config/site";
import { getCategories, getCollections, getProducts } from "@/lib/catalog/queries";
import { legalDocuments } from "@/lib/data/legal";

/**
 * Public sitemap — TURELAX catalogue, collections, categories and legal docs.
 * Private areas (/client, /admin, /api) and favourites are intentionally
 * excluded. Demonstration products are published as concepts and included;
 * drafts are never listed.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/produits`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/categories`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site.url}/collections`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site.url}/sur-mesure`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/professionnels`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/devis`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/comment-ca-marche`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/a-propos`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/recherche`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${site.url}/legal`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${site.url}/login`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/register`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const legalRoutes: MetadataRoute.Sitemap = legalDocuments.map((doc) => ({
    url: `${site.url}/legal/${doc.slug}`,
    lastModified: new Date(doc.updatedAt),
    changeFrequency: "yearly" as const,
    priority: 0.4,
  }));

  let dynamicRoutes: MetadataRoute.Sitemap = [];
  try {
    const [products, categories, collections] = await Promise.all([
      getProducts(),
      getCategories(),
      getCollections(),
    ]);
    dynamicRoutes = [
      ...products.map((p) => ({
        url: `${site.url}/produits/${p.slug}`,
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      })),
      ...categories.map((c) => ({
        url: `${site.url}/categories/${c.slug}`,
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      })),
      ...collections.map((c) => ({
        url: `${site.url}/collections/${c.slug}`,
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      })),
    ];
  } catch {
    // Catalogue unavailable — publish the static routes only.
  }

  return [...staticRoutes, ...dynamicRoutes, ...legalRoutes];
}