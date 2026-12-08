import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { User } from "@/lib/models/User";
import { hashPassword, hashResetToken } from "@/lib/auth/password";
import { parseJsonBody, validateEmail, validatePassword, isNonEmptyString } from "@/lib/api/validate";
import { badRequest, handleApiError, serviceUnavailable } from "@/lib/api/errors";

export async function POST(req: Request) {
  const body = await parseJsonBody<Record<string, unknown>>(req);
  if (!body) return badRequest("Invalid request body");

  const email = validateEmail(body.email);
  const password = validatePassword(body.password);
  const token = isNonEmptyString(body.token) ? body.token : null;

  if (!email || !password || !token) {
    return badRequest("Email, token, and new password (min 8 chars) are required");
  }

  if (body.confirmPassword && body.password !== body.confirmPassword) {
    return badRequest("Passwords do not match");
  }

  try {
    await connectDB();
  } catch {
    return serviceUnavailable();
  }

  try {
    const user = await User.findOne({
      email,
      resetPasswordToken: hashResetToken(token),
      resetPasswordExpires: { $gt: new Date() },
    });

    if (!user) {
      return badRequest("Invalid or expired reset token");
    }

    user.password = await hashPassword(password);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    return NextResponse.json({ ok: true, message: "Password updated successfully" });
  } catch (error) {
    return handleApiError(error);
  }
}
