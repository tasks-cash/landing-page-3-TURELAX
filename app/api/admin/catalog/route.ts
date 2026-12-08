import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Product } from "@/lib/models/Product";
import { Category } from "@/lib/models/Category";
import { Collection } from "@/lib/models/Collection";
import { QuoteRequest } from "@/lib/models/QuoteRequest";
import { Contact } from "@/lib/models/Contact";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";

/** GET /api/admin/catalog — catalogue overview counts for the dashboard. */
export async function GET(req: NextRequest) {
  try {
    requireAdminFromRequest(req);
    await connectDB();

    const [
      products,
      publishedProducts,
      categories,
      collections,
      newContacts,
      newRequests,
      totalRequests,
    ] = await Promise.all([
      Product.countDocuments(),
      Product.countDocuments({ publicationStatus: "published" }),
      Category.countDocuments(),
      Collection.countDocuments(),
      Contact.countDocuments({ status: "new" }),
      QuoteRequest.countDocuments({ status: "NEW" }),
      QuoteRequest.countDocuments(),
    ]);

    return NextResponse.json({
      counts: {
        products,
        publishedProducts,
        categories,
        collections,
        newContacts,
        newRequests,
        totalRequests,
      },
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}