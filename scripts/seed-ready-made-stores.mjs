/**
 * Seed 100 ready-made stores into MongoDB.
 *
 *   pnpm run seed:stores
 */
import mongoose from "mongoose";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/icard";

const ReadyMadeStoreSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    gallery: { type: [String], default: [] },
    screenshots: { type: [String], default: [] },
    features: { type: [String], default: [] },
    includedPages: { type: [String], default: [] },
    technologies: { type: [String], default: [] },
    deliveryTime: { type: String, default: "3–7 business days" },
    customizationOptions: { type: [String], default: [] },
    status: { type: String, enum: ["ready_to_sell", "draft", "sold"], default: "ready_to_sell" },
    priceLabel: { type: String, default: "Contact for price" },
    featured: { type: Boolean, default: false },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const ReadyMadeStore =
  mongoose.models.ReadyMadeStore || mongoose.model("ReadyMadeStore", ReadyMadeStoreSchema);

async function main() {
  const raw = fs.readFileSync(path.join(__dirname, "ready-made-stores-seed.json"), "utf8");
  const stores = JSON.parse(raw);

  console.log(`Connecting to ${MONGODB_URI}...`);
  await mongoose.connect(MONGODB_URI);

  let upserted = 0;
  for (const store of stores) {
    await ReadyMadeStore.findOneAndUpdate(
      { slug: store.slug },
      { $set: store },
      { upsert: true, new: true }
    );
    upserted++;
  }

  console.log(`Seeded ${upserted} ready-made stores.`);
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
