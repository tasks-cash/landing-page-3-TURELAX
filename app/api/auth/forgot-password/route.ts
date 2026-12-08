import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { User } from "@/lib/models/User";
import { generateResetToken, hashResetToken } from "@/lib/auth/password";
import { parseJsonBody, validateEmail } from "@/lib/api/validate";
import { badRequest, handleApiError, serviceUnavailable } from "@/lib/api/errors";

export async function POST(req: Request) {
  const body = await parseJsonBody<Record<string, unknown>>(req);
  if (!body) return badRequest("Invalid request body");

  const email = validateEmail(body.email);
  if (!email) return badRequest("Valid email is required");

  try {
    await connectDB();
  } catch {
    return serviceUnavailable();
  }

  try {
    const user = await User.findOne({ email, isActive: true });
    // Always return success to avoid email enumeration
    const genericResponse = NextResponse.json({
      ok: true,
      message: "If an account exists for this email, reset instructions have been sent.",
    });

    if (!user) return genericResponse;

    const { token, hash, expires } = generateResetToken();
    user.resetPasswordToken = hash;
    user.resetPasswordExpires = expires;
    await user.save();

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3006";
    const resetUrl = `${appUrl}/reset-password?token=${token}&email=${encodeURIComponent(email)}`;

    // In production, send email. For dev, log the reset URL.
    if (process.env.NODE_ENV !== "production") {
      console.log("[Password Reset]", resetUrl);
    }

    return genericResponse;
  } catch (error) {
    return handleApiError(error);
  }
}
