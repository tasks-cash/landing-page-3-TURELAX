import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getSession, getSessionFromRequest } from "./get-session";
import type { SessionPayload } from "./session";
import type { Role } from "./rbac";
import { AuthError } from "./require-client";

/** Roles that may access the administration area (full access). */
const ADMIN_ROLES: Role[] = ["admin", "super_admin"];

export async function requireAdminSession(): Promise<SessionPayload> {
  const session = await getSession();
  if (!session) throw new AuthError("Authentication required");
  if (!ADMIN_ROLES.includes(session.role)) throw new AuthError("Admin access only", 403);
  return session;
}

export function requireAdminFromRequest(req: NextRequest): SessionPayload {
  const session = getSessionFromRequest(req);
  if (!session) throw new AuthError("Authentication required");
  if (!ADMIN_ROLES.includes(session.role)) throw new AuthError("Admin access only", 403);
  return session;
}

export { authErrorResponse } from "./require-client";
