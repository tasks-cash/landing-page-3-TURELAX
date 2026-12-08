import { NextResponse } from "next/server";
import { signSession, SESSION_COOKIE, SESSION_MAX_AGE, type SessionPayload } from "./session";

export function attachSessionCookie(res: NextResponse, payload: SessionPayload): NextResponse {
  const token = signSession(payload);
  res.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  return res;
}

export function createSessionResponse(
  payload: SessionPayload,
  body: Record<string, unknown> = { ok: true }
) {
  const res = NextResponse.json(body);
  return attachSessionCookie(res, payload);
}
