import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db/mongodb";
import { User } from "@/lib/models/User";
import { ClientProfile } from "@/lib/models/ClientProfile";
import { requireClientSession } from "@/lib/auth/require-client";
import { parseJsonBody, isNonEmptyString } from "@/lib/api/validate";
import { badRequest, handleApiError, serviceUnavailable } from "@/lib/api/errors";
import { serializeClientMe } from "@/lib/serializers/client";

export async function PATCH(req: Request) {
  try {
    await requireClientSession();
  } catch (error) {
    return handleApiError(error);
  }

  const body = await parseJsonBody<Record<string, unknown>>(req);
  if (!body) return badRequest("Invalid request body");

  try {
    await connectDB();
  } catch {
    return serviceUnavailable();
  }

  try {
    const session = await requireClientSession();
    const user = await User.findById(session.sub);
    if (!user) return badRequest("User not found");

    let profile = await ClientProfile.findOne({ userId: user._id });
    if (!profile) {
      profile = await ClientProfile.create({ userId: user._id });
    }

    const section = body.section as string | undefined;

    if (section === "personal" || !section) {
      if (isNonEmptyString(body.name)) user.name = body.name.trim();
      if (isNonEmptyString(body.phone)) profile.phone = body.phone.trim();
      if (isNonEmptyString(body.country)) profile.country = body.country.trim();
      if (isNonEmptyString(body.email)) {
        // email change not allowed via profile for security
      }
    }

    if (section === "company" || !section) {
      if (isNonEmptyString(body.company)) {
        profile.company = body.company.trim();
        user.company = body.company.trim();
      }
      if (isNonEmptyString(body.website)) profile.website = body.website.trim();
      if (isNonEmptyString(body.industry)) profile.industry = body.industry.trim();
      if (isNonEmptyString(body.companySize)) profile.companySize = body.companySize.trim();
    }

    if (section === "billing") {
      if (isNonEmptyString(body.billingContactName))
        profile.billingContactName = body.billingContactName.trim();
      if (isNonEmptyString(body.billingEmail)) profile.billingEmail = body.billingEmail.trim();
      if (typeof body.taxId === "string") profile.taxId = body.taxId.trim();
      if (isNonEmptyString(body.preferredPaymentMethod))
        profile.preferredPaymentMethod = body.preferredPaymentMethod as
          | "payoneer"
          | "stripe"
          | "bank_transfer"
          | "custom";
      if (body.billingAddress && typeof body.billingAddress === "object") {
        profile.billingAddress = body.billingAddress as typeof profile.billingAddress;
      }
    }

    if (section === "notifications" && body.notificationPreferences) {
      profile.notificationPreferences = {
        ...profile.notificationPreferences?.toObject?.() ?? profile.notificationPreferences,
        ...(body.notificationPreferences as Record<string, boolean>),
      };
    }

    await user.save();
    await profile.save();

    return NextResponse.json({
      ok: true,
      client: serializeClientMe(user, profile),
    });
  } catch (error) {
    return handleApiError(error);
  }
}
