import { NextRequest, NextResponse } from "next/server";
import { verifySession, SESSION_COOKIE, type SessionPayload } from "@/lib/auth/session";
import { connectDB } from "@/lib/db/mongodb";
import { User } from "@/lib/models/User";

/**
 * Session revocation: a JWT is only valid if it was issued at or after the
 * account's `passwordChangedAt` timestamp. Changing a password therefore
 * revokes every previously issued session for that account, while accounts
 * that never changed a password (no timestamp) keep working as before.
 */
async function isRevokedSession(session: SessionPayload & { iat?: number }): Promise<boolean> {
  try {
    await connectDB();
    const user = await User.findById(session.sub).select("passwordChangedAt").lean();
    if (!user?.passwordChangedAt) return false;
    return (session.iat ?? 0) * 1000 < new Date(user.passwordChangedAt).getTime();
  } catch {
    // Fail open on lookup errors — request guards still enforce authentication.
    return false;
  }
}

export default async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  let session = token ? (verifySession(token) as (SessionPayload & { iat?: number }) | null) : null;
  if (session && (await isRevokedSession(session))) session = null;

  const isApiPath = pathname.startsWith("/api/admin") || pathname.startsWith("/api/client");
  if (isApiPath) {
    if (!session) {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 });
    }
    return NextResponse.next();
  }

  if (pathname.startsWith("/client") && pathname !== "/client") {
    if (!session) {
      const login = new URL("/login", req.url);
      login.searchParams.set("next", pathname);
      return NextResponse.redirect(login);
    }
    if (session.role !== "client" && session.role !== "admin" && session.role !== "team" && session.role !== "super_admin") {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  if (pathname.startsWith("/admin")) {
    if (!session) {
      const login = new URL("/login", req.url);
      login.searchParams.set("next", pathname);
      return NextResponse.redirect(login);
    }
    if (session.role !== "admin" && session.role !== "super_admin") {
      return NextResponse.redirect(new URL("/client/dashboard", req.url));
    }
  }

  if (pathname.startsWith("/dashboard")) {
    if (!session) {
      const login = new URL("/login", req.url);
      login.searchParams.set("next", pathname);
      return NextResponse.redirect(login);
    }
    if (pathname.startsWith("/dashboard/admin") && session.role !== "admin" && session.role !== "super_admin") {
      return NextResponse.redirect(new URL("/dashboard/client", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/client/:path*", "/admin/:path*", "/dashboard/:path*", "/api/admin/:path*", "/api/client/:path*"],
};
