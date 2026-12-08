import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db/mongodb";
import { User } from "@/lib/models/User";
import { requireClientSession } from "@/lib/auth/require-client";
import { parseJsonBody, validatePassword, isNonEmptyString } from "@/lib/api/validate";
import { badRequest, handleApiError, serviceUnavailable } from "@/lib/api/errors";

export async function PATCH(req: Request) {
  try {
    await requireClientSession();
  } catch (error) {
    return handleApiError(error);
  }

  const body = await parseJsonBody<Record<string, unknown>>(req);
  if (!body) return badRequest("Invalid request body");

  const currentPassword = isNonEmptyString(body.currentPassword) ? body.currentPassword : null;
  const newPassword = validatePassword(body.newPassword);

  if (!currentPassword || !newPassword) {
    return badRequest("Current password and new password (min 8 chars) are required");
  }

  if (body.confirmPassword && body.newPassword !== body.confirmPassword) {
    return badRequest("New passwords do not match");
  }

  try {
    await connectDB();
  } catch {
    return serviceUnavailable();
  }

  try {
    const session = await requireClientSession();
    const user = await User.findById(session.sub);
    if (!user) return badRequest("User not found");

    const valid = await bcrypt.compare(currentPassword, user.password);
    if (!valid) return badRequest("Current password is incorrect");

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    return NextResponse.json({ ok: true, message: "Password updated successfully" });
  } catch (error) {
    return handleApiError(error);
  }
}
