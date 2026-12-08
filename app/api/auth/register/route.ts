import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { User } from "@/lib/models/User";
import { ClientProfile } from "@/lib/models/ClientProfile";
import { hashPassword } from "@/lib/auth/password";
import { createSessionResponse } from "@/lib/auth/set-session-cookie";
import { parseJsonBody, validateEmail, validatePassword, isNonEmptyString } from "@/lib/api/validate";
import { badRequest, handleApiError, serviceUnavailable } from "@/lib/api/errors";

export async function POST(req: Request) {
  const body = await parseJsonBody<Record<string, unknown>>(req);
  if (!body) return badRequest("Invalid request body");

  const email = validateEmail(body.email);
  const password = validatePassword(body.password);
  const name = isNonEmptyString(body.name) ? body.name.trim() : null;

  if (!email || !password || !name) {
    return badRequest("Name, valid email, and password (min 8 chars) are required");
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
    const existing = await User.findOne({ email });
    if (existing) {
      return badRequest("An account with this email already exists");
    }

    const passwordHash = await hashPassword(password);
    const user = await User.create({
      email,
      password: passwordHash,
      name,
      role: "client",
      company: isNonEmptyString(body.company) ? body.company.trim() : undefined,
      isActive: true,
    });

    await ClientProfile.create({
      userId: user._id,
      phone: isNonEmptyString(body.phone) ? body.phone.trim() : "",
      country: isNonEmptyString(body.country) ? body.country.trim() : "",
      company: isNonEmptyString(body.company) ? body.company.trim() : "",
      status: "Active",
    });

    return createSessionResponse(
      {
        sub: user._id.toString(),
        email: user.email,
        name: user.name,
        role: user.role,
      },
      {
        ok: true,
        redirectTo: "/client/dashboard",
        user: { name: user.name, email: user.email, role: user.role },
      }
    );
  } catch (error) {
    return handleApiError(error);
  }
}
