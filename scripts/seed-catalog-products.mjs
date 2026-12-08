#!/usr/bin/env node
/**
 * TURELAX — seed the 20 catalog products (illustrative concepts).
 *
 * Usage:  node scripts/seed-catalog-products.mjs
 *         MONGODB_URI=mongodb://127.0.0.1:27017/turelax_test node scripts/seed-catalog-products.mjs
 *
 * Mechanism reused from `scripts/seed-turelax-catalog.mjs`:
 * - Refuses to touch any database other than `turelax` / `turelax_test` — the
 *   legacy `icard` (and any other) database is never written to.
 * - Idempotent upsert by slug — running twice creates no duplicates and never
 *   deletes existing products.
 * - Products are marked `isDemo: true` (illustrative catalogue concepts,
 *   quote pricing only) until their commercial availability is confirmed.
 * - Categories and collections are reused from the existing catalog dataset
 *   (same slugs as `npm run seed:catalog`) — no duplicates are created.
 */

import { createRequire } from "node:module";
import { registerHooks } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import fs from "node:fs";

const require = createRequire(import.meta.url);
const mongoose = require("mongoose");

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");

/* ── Node module hooks (script-local only) ────────────────────────────────
   The TypeScript model files live in `lib/models` and are imported unchanged:
   1. `mongoose` is redirected to an ESM bridge exposing its named exports.
   2. Extensionless relative TypeScript imports (e.g. `./Category`) resolve to
      their `.ts` files, as they do under Next.js' bundler.
   No application code, model or schema is modified. */
const BRIDGE_URL = pathToFileURL(path.join(__dirname, "mongoose-esm-bridge.mjs")).href;
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "mongoose" && !String(context.parentURL || "").endsWith("mongoose-esm-bridge.mjs")) {
      return { url: BRIDGE_URL, shortCircuit: true };
    }
    if (specifier.startsWith(".") && !path.extname(specifier) && context.parentURL) {
      const candidate = path.resolve(path.dirname(fileURLToPath(context.parentURL)), `${specifier}.ts`);
      if (fs.existsSync(candidate)) {
        return { url: pathToFileURL(candidate).href, shortCircuit: true };
      }
    }
    return nextResolve(specifier, context);
  },
});
const { PRODUCTS, CONCEPT_NOTE } = await import(path.join(__dirname, "catalog-products-data.mjs"));
const { demoCatalog } = await import(path.join(ROOT, "lib", "data", "catalog-demo.ts"));

const DEFAULT_URI = "mongodb://127.0.0.1:27017/turelax?directConnection=true";
const ALLOWED_DB_NAMES = new Set(["turelax", "turelax_test"]);

/** Extract the database name from a MongoDB connection string. */
function dbNameFromUri(uri) {
  const withoutQuery = uri.split("?")[0];
  const afterHost = withoutQuery.split("/").slice(3).join("/");
  return decodeURIComponent(afterHost || "");
}

/** Map a `/images/...` URL to its file under /public. */
function publicFileFor(imagePath) {
  return path.join(ROOT, "public", imagePath.replace(/^\//, ""));
}

async function main() {
  const uri = process.env.MONGODB_URI || DEFAULT_URI;
  const dbName = dbNameFromUri(uri);

  // ── Verify the resolved database identity BEFORE any write ──
  console.log(`[seed:products] resolved database: "${dbName || "(none)"}"`);
  if (!ALLOWED_DB_NAMES.has(dbName)) {
    console.error(
      `[seed:products] REFUSED — this command only writes to ${[...ALLOWED_DB_NAMES].join(" or ")}.` +
        `\n  Resolved: "${dbName}" — nothing was written.`
    );
    process.exit(1);
  }

  await mongoose.connect(uri, { bufferCommands: false });
  const actual = mongoose.connection.name;
  if (!ALLOWED_DB_NAMES.has(actual)) {
    console.error(`[seed:products] REFUSED — connected database is "${actual}".`);
    process.exit(1);
  }
  console.log(`[seed:products] connected to "${actual}" — seeding 20 catalog products…`);

  const { Category } = await import(path.join(ROOT, "lib", "models", "Category.ts"));
  const { Collection } = await import(path.join(ROOT, "lib", "models", "Collection.ts"));
  const { Product } = await import(path.join(ROOT, "lib", "models", "Product.ts"));

  let created = 0;
  let updated = 0;
  /** Upsert by slug, counting creates vs updates honestly. */
  async function upsertBySlug(Model, slug, fields) {
    const exists = await Model.exists({ slug });
    await Model.findOneAndUpdate({ slug }, fields, { upsert: true, new: true });
    if (exists) updated += 1;
    else created += 1;
  }

  // ── Categories: reuse the six existing catalog categories (same slugs as
  //    the demo dataset / npm run seed:catalog — upsert, never duplicated). ──
  const catIdBySlug = new Map();
  for (const cat of demoCatalog.categories) {
    await upsertBySlug(Category, cat.slug, {
      slug: cat.slug,
      name: cat.name,
      shortDescription: cat.shortDescription,
      description: cat.description,
      coverImage: cat.coverImage,
      displayOrder: cat.displayOrder,
      visible: cat.visible,
      featured: cat.featured,
    });
    const doc = await Category.findOne({ slug: cat.slug }).select("_id");
    catIdBySlug.set(cat.slug, String(doc._id));
  }

  // ── Collections: reuse existing collections (same slugs — no duplicates). ──
  const colIdBySlug = new Map();
  for (const col of demoCatalog.collections) {
    await upsertBySlug(Collection, col.slug, {
      slug: col.slug,
      name: col.name,
      intro: col.intro,
      story: col.story,
      coverImage: col.coverImage,
      gallery: col.gallery,
      featured: col.featured,
      exclusivePreview: col.exclusivePreview,
      published: col.published,
      displayOrder: col.displayOrder,
    });
    const doc = await Collection.findOne({ slug: col.slug }).select("_id");
    colIdBySlug.set(col.slug, String(doc._id));
  }

  // ── Products: 20 entries, upsert by slug (never deleted, never duplicated) ──
  const productCountBefore = await Product.countDocuments();
  const createdBeforeProducts = created;
  const updatedBeforeProducts = updated;
  for (const prod of PRODUCTS) {
    await upsertBySlug(Product, prod.slug, {
      slug: prod.slug,
      sku: prod.sku,
      name: prod.name,
      shortDescription: prod.shortDescription,
      description: prod.description,
      designNotes: {
        fr: `${prod.designNotes.fr} ${CONCEPT_NOTE.fr}`,
        en: `${prod.designNotes.en} ${CONCEPT_NOTE.en}`,
      },
      customizationNotes: prod.customizationNotes,
      categoryId: catIdBySlug.get(prod.categorySlug) ?? null,
      collectionIds: prod.collectionSlugs.map((s) => colIdBySlug.get(s)).filter(Boolean),
      coverImage: prod.coverImage,
      hoverImage: prod.hoverImage,
      gallery: prod.gallery,
      videoUrl: "",
      materials: prod.materials,
      finishes: prod.finishes,
      colors: prod.colors,
      dimensions: prod.dimensions,
      attributes: prod.attributes,
      price: null,
      currency: "EUR",
      pricingMode: "quote",
      customizable: true,
      wholesaleAvailable: prod.wholesaleAvailable,
      minimumQuantity: null,
      featured: prod.featured,
      exclusivePreview: false,
      displayOrder: prod.displayOrder,
      publicationStatus: "published",
      isDemo: true,
    });
  }

  // ── Verification ──────────────────────────────────────────────────────
  const totalProducts = await Product.countDocuments();
  const totalCategories = await Category.countDocuments();
  const distinctSlugs = await Product.distinct("slug");
  const distinctSkus = await Product.distinct("sku");
  const seeded = await Product.find({ sku: /^TLX-CAT-/ }).lean();

  // Category relationship validity (every seeded product points to a category)
  const validCategoryIds = new Set([...catIdBySlug.values()]);
  const invalidCategoryLinks = seeded.filter(
    (p) => !p.categoryId || !validCategoryIds.has(String(p.categoryId))
  );

  // Image resolution: every cover/hover/gallery path must exist under /public
  let validImages = 0;
  const missingImages = [];
  for (const p of seeded) {
    for (const img of [p.coverImage, p.hoverImage, ...(p.gallery || [])]) {
      if (!img) continue;
      if (fs.existsSync(publicFileFor(img))) validImages += 1;
      else missingImages.push(`${p.sku}: ${img}`);
    }
  }

  // Duplicate detection across the whole collection (slug + SKU uniqueness)
  const duplicates = distinctSlugs.length !== totalProducts || distinctSkus.length !== totalProducts;

  const verified =
    seeded.length === PRODUCTS.length &&
    invalidCategoryLinks.length === 0 &&
    missingImages.length === 0 &&
    !duplicates &&
    seeded.every((p) => p.pricingMode === "quote" && p.price === null && p.isDemo === true);

  console.log(
    `[seed:products] done — ${created} created, ${updated} updated (idempotent upsert by slug). ` +
      `Products in DB before run: ${productCountBefore}.`
  );
  console.log("────────────────── CATALOG REPORT ──────────────────");
  console.log(`DATABASE_NAME: ${actual}`);
  console.log(`PRODUCTS_INSERTED: ${created - createdBeforeProducts}`);
  console.log(`PRODUCTS_UPDATED: ${updated - updatedBeforeProducts}`);
  console.log(`TOTAL_CATALOG_PRODUCTS: ${totalProducts}`);
  console.log(`CATEGORIES_COUNT: ${totalCategories}`);
  console.log(`VALID_PRODUCT_IMAGES: ${validImages}`);
  console.log(`CATALOG_VERIFIED: ${verified ? "YES" : "NO"}`);
  console.log("FRONTEND_MODIFIED = NO");
  console.log("BACKEND_MODIFIED = NO");
  console.log("DATABASE_SCHEMA_MODIFIED = NO");
  if (invalidCategoryLinks.length) {
    console.log(`INVALID_CATEGORY_LINKS: ${invalidCategoryLinks.map((p) => p.sku).join(", ")}`);
  }
  if (missingImages.length) {
    console.log(`MISSING_IMAGES: ${missingImages.join(" | ")}`);
  }
  if (duplicates) {
    console.log("DUPLICATES_DETECTED: YES");
  }

  await mongoose.disconnect();
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("[seed:products] failed:", err.message);
    process.exit(1);
  });
