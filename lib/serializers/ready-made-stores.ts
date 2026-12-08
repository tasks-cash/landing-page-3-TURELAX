import type { ReadyMadeStoreRecord } from "@/lib/data/ready-made-stores-catalog";

type StoreDoc = {
  _id: { toString(): string };
  title: string;
  slug: string;
  category: string;
  description: string;
  image: string;
  gallery?: string[];
  screenshots?: string[];
  features?: string[];
  includedPages?: string[];
  technologies?: string[];
  deliveryTime?: string;
  customizationOptions?: string[];
  status: string;
  price?: number;
  priceLabel?: string;
  featured?: boolean;
  sortOrder?: number;
  createdAt?: Date;
  updatedAt?: Date;
};

export function serializeReadyMadeStore(doc: StoreDoc | ReadyMadeStoreRecord) {
  const id = "_id" in doc ? doc._id.toString() : doc.slug;
  const gallery =
    "gallery" in doc && doc.gallery?.length
      ? doc.gallery
      : "screenshots" in doc && doc.screenshots?.length
        ? doc.screenshots
        : [];
  const screenshots =
    "screenshots" in doc && doc.screenshots?.length
      ? doc.screenshots
      : gallery.length
        ? gallery
        : [];
  return {
    id,
    title: doc.title,
    slug: doc.slug,
    category: doc.category,
    industry: "industry" in doc ? doc.industry : "",
    description: doc.description,
    longDescription: "longDescription" in doc ? doc.longDescription : doc.description,
    image: doc.image,
    gallery,
    screenshots,
    features: doc.features ?? [],
    includedPages: doc.includedPages ?? [],
    technologies: doc.technologies ?? [],
    deliveryTime: doc.deliveryTime ?? "3–7 business days",
    customizationOptions: doc.customizationOptions ?? [],
    status: doc.status === "ready_to_sell" ? "available" : doc.status,
    price:
      "price" in doc && typeof doc.price === "number"
        ? doc.price
        : undefined,
    priceLabel:
      doc.priceLabel ??
      ("price" in doc && typeof doc.price === "number" ? `$${doc.price.toLocaleString("en-US")}` : "Contact for price"),
    featured: Boolean(doc.featured),
    sortOrder: doc.sortOrder ?? 0,
    createdAt: "createdAt" in doc && doc.createdAt ? doc.createdAt.toISOString() : undefined,
    updatedAt: "updatedAt" in doc && doc.updatedAt ? doc.updatedAt.toISOString() : undefined,
  };
}

export function serializeReadyMadeStoreInquiry(doc: {
  _id: { toString(): string };
  name: string;
  email: string;
  phone?: string;
  telegram?: string;
  storeSlug: string;
  storeTitle?: string;
  message: string;
  status: string;
  createdAt?: Date;
  updatedAt?: Date;
}) {
  return {
    id: doc._id.toString(),
    name: doc.name,
    email: doc.email,
    phone: doc.phone ?? "",
    telegram: doc.telegram ?? "",
    storeSlug: doc.storeSlug,
    storeTitle: doc.storeTitle ?? "",
    message: doc.message,
    status: doc.status,
    createdAt: doc.createdAt?.toISOString(),
    updatedAt: doc.updatedAt?.toISOString(),
  };
}

export type SerializedReadyMadeStore = ReturnType<typeof serializeReadyMadeStore>;
