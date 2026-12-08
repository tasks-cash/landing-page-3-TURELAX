import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getSession, getSessionFromRequest } from "./get-session";
import type { SessionPayload } from "./session";

export class AuthError extends Error {
  constructor(
    message: string,
    public status: number = 401
  ) {
    super(message);
    this.name = "AuthError";
  }
}

export async function requireClientSession(): Promise<SessionPayload> {
  const session = await getSession();
  if (!session) throw new AuthError("Authentication required");
  if (session.role !== "client") throw new AuthError("Client access only", 403);
  return session;
}

export function requireClientFromRequest(req: NextRequest): SessionPayload {
  const session = getSessionFromRequest(req);
  if (!session) throw new AuthError("Authentication required");
  if (session.role !== "client") throw new AuthError("Client access only", 403);
  return session;
}

export function authErrorResponse(error: unknown) {
  if (error instanceof AuthError) {
    return NextResponse.json({ error: error.message }, { status: error.status });
  }
  return NextResponse.json({ error: "Internal server error" }, { status: 500 });
}
