#!/usr/bin/env node
/**
 * TURELAX — explicit DEVELOPMENT catalogue seed (optional).
 *
 * Usage:  npm run seed:catalog
 *         MONGODB_URI=mongodb://127.0.0.1:27017/turelax_test npm run seed:catalog
 *
 * Rules (see docs/TURELAX_V1_REPORT.md §10):
 * - Development-only: refuses to touch any database other than `turelax` or
 *   `turelax_test` — the legacy `icard` database is never written to.
 * - Idempotent: upsert by slug — running it twice creates no duplicates.
 * - Never deletes or overwrites the slug of existing records; never deletes
 *   products, whether demo or real.
 * - Demonstration records are clearly identifiable (`isDemo: true`,
 *   `TLX-DEMO-*` SKUs, non-purchasable, `pricingMode: "quote"`).
 *
 * Public catalogue requests never seed automatically — this command is the
 * only way demonstration data enters the database.
 */

import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import path from "node:path";

const require = createRequire(import.meta.url);
const mongoose = require("mongoose");

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const { demoCatalog } = await import(
  path.join(__dirname, "..", "lib", "data", "catalog-demo.ts")
);

const DEFAULT_URI = "mongodb://127.0.0.1:27017/turelax?directConnection=true";
const ALLOWED_DB_NAMES = new Set(["turelax", "turelax_test"]);

/** Extract the database name from a MongoDB connection string. */
function dbNameFromUri(uri) {
  const withoutQuery = uri.split("?")[0];
  const afterHost = withoutQuery.split("/").slice(3).join("/");
  return decodeURIComponent(afterHost || "");
}

async function main() {
  const uri = process.env.MONGODB_URI || DEFAULT_URI;
  const dbName = dbNameFromUri(uri);

  // ── Verify the resolved database identity BEFORE any write ──
  console.log(`[seed:catalog] resolved database: "${dbName || "(none)"}"`);
  if (!ALLOWED_DB_NAMES.has(dbName)) {
    console.error(
      `[seed:catalog] REFUSED — this command only writes to ${[...ALLOWED_DB_NAMES].join(" or ")}.` +
        `\n  Resolved: "${dbName}" — nothing was written.`
    );
    process.exit(1);
  }

  await mongoose.connect(uri, { bufferCommands: false });
  const actual = mongoose.connection.name;
  if (!ALLOWED_DB_NAMES.has(actual)) {
    console.error(`[seed:catalog] REFUSED — connected database is "${actual}".`);
    process.exit(1);
  }
  console.log(`[seed:catalog] connected to "${actual}" — seeding demonstration catalogue…`);

  // TS model modules load via Node's native type stripping; they register on
  // the same mongoose instance this script uses.
  const { Category } = await import(path.join(__dirname, "..", "lib", "models", "Category.ts"));
  const { Collection } = await import(
    path.join(__dirname, "..", "lib", "models", "Collection.ts")
  );
  const { Product } = await import(path.join(__dirname, "..", "lib", "models", "Product.ts"));

  let created = 0;
  let updated = 0;
  /** Upsert by slug, counting creates vs updates honestly. */
  async function upsertBySlug(Model, slug, fields) {
    const exists = await Model.exists({ slug });
    await Model.findOneAndUpdate({ slug }, fields, { upsert: true, new: true });
    if (exists) updated += 1;
    else created += 1;
  }

  // ── Categories (upsert by slug — no deletions) ──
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

  // ── Collections (upsert by slug — no deletions) ──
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

  // ── Products (upsert by slug — never deleted, never duplicated) ──
  for (const prod of demoCatalog.products) {
    await upsertBySlug(Product, prod.slug, {
        slug: prod.slug,
        sku: prod.sku,
        name: prod.name,
        shortDescription: prod.shortDescription,
        description: prod.description,
        designNotes: prod.designNotes,
        customizationNotes: prod.customizationNotes,
        categoryId: catIdBySlug.get(prod.categorySlug) ?? null,
        collectionIds: prod.collectionSlugs.map((s) => colIdBySlug.get(s)).filter(Boolean),
        coverImage: prod.coverImage,
        hoverImage: prod.hoverImage,
        gallery: prod.gallery,
        videoUrl: prod.videoUrl,
        materials: prod.materials,
        finishes: prod.finishes,
        colors: prod.colors,
        dimensions: prod.dimensions,
        attributes: prod.attributes,
        price: prod.price,
        currency: prod.currency,
        pricingMode: prod.pricingMode,
        customizable: prod.customizable,
        wholesaleAvailable: prod.wholesaleAvailable,
        minimumQuantity: prod.minimumQuantity,
        featured: prod.featured,
        exclusivePreview: prod.exclusivePreview,
        displayOrder: prod.displayOrder,
        publicationStatus: prod.publicationStatus,
        isDemo: true,
    });
  }

  const totals = {
    categories: await Category.countDocuments(),
    collections: await Collection.countDocuments(),
    products: await Product.countDocuments(),
    demoProducts: await Product.countDocuments({ isDemo: true }),
  };
  console.log(
    `[seed:catalog] done — ${created} created, ${updated} updated (idempotent upsert by slug).`
  );
  console.log(`[seed:catalog] database totals:`, totals);
  await mongoose.disconnect();
/*__NEXT__*/
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("[seed:catalog] failed:", err.message);
    process.exit(1);
  });