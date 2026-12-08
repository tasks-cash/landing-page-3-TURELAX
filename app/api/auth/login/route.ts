import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db/mongodb";
import { User } from "@/lib/models/User";
import { LoginSession } from "@/lib/models/LoginSession";
import { logActivity } from "@/lib/services/activity";
import { signSession, SESSION_COOKIE, SESSION_MAX_AGE } from "@/lib/auth/session";

export async function POST(req: Request) {
  let email: unknown;
  let password: unknown;
  try {
    ({ email, password } = await req.json());
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  if (typeof email !== "string" || typeof password !== "string" || !email || !password) {
    return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
  }

  try {
    await connectDB();
  } catch {
    return NextResponse.json({ error: "Service temporarily unavailable" }, { status: 503 });
  }

  const user = await User.findOne({ email: email.toLowerCase().trim() });

  // Generic message for both unknown email and wrong password
  if (!user || !user.isActive || !(await bcrypt.compare(password, user.password))) {
    return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
  }

  const token = signSession({
    sub: user._id.toString(),
    email: user.email,
    name: user.name,
    role: user.role,
  });

  await LoginSession.create({
    userId: user._id,
    ipAddress: req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || undefined,
    userAgent: req.headers.get("user-agent") || undefined,
    success: true,
  });

  if (user.role === "client") {
    await logActivity(user._id, "auth", "login", "Successful login", undefined, req);
  }

  const redirectTo = user.role === "admin" || user.role === "super_admin" ? "/admin/dashboard" : "/client/dashboard";

  const res = NextResponse.json({
    ok: true,
    redirectTo,
    user: { name: user.name, email: user.email, role: user.role },
  });
  res.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  return res;
}
