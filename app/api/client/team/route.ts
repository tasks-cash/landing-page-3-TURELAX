import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { TeamMember } from "@/lib/models/TeamMember";
import { requireClientSession } from "@/lib/auth/require-client";
import { parseJsonBody, validateEmail, isNonEmptyString } from "@/lib/api/validate";
import { badRequest, handleApiError, serviceUnavailable } from "@/lib/api/errors";
import { toTitleCase } from "@/lib/utils/format";

const VALID_ROLES = ["viewer", "manager", "billing", "technical"] as const;

export async function GET() {
  let session;
  try {
    session = await requireClientSession();
  } catch (error) {
    return handleApiError(error);
  }

  try {
    await connectDB();
  } catch {
    return serviceUnavailable();
  }

  try {
    const members = await TeamMember.find({ ownerId: session.sub }).sort({ createdAt: -1 });
    return NextResponse.json({
      ok: true,
      members: members.map((m) => ({
        id: m._id.toString(),
        email: m.email,
        name: m.name || m.email.split("@")[0],
        role: toTitleCase(m.role),
        status: toTitleCase(m.status),
        invitedAt: m.invitedAt?.toISOString?.() || "",
      })),
    });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(req: Request) {
  let session;
  try {
    session = await requireClientSession();
  } catch (error) {
    return handleApiError(error);
  }

  const body = await parseJsonBody<Record<string, unknown>>(req);
  if (!body) return badRequest("Invalid request body");

  const email = validateEmail(body.email);
  const role = isNonEmptyString(body.role) ? body.role.toLowerCase() : "viewer";
  const name = isNonEmptyString(body.name) ? body.name.trim() : undefined;

  if (!email) return badRequest("Valid email is required");
  if (!VALID_ROLES.includes(role as (typeof VALID_ROLES)[number])) {
    return badRequest("Invalid role");
  }

  try {
    await connectDB();
  } catch {
    return serviceUnavailable();
  }

  try {
    const existing = await TeamMember.findOne({ ownerId: session.sub, email });
    if (existing) return badRequest("This email has already been invited");

    const member = await TeamMember.create({
      ownerId: session.sub,
      email,
      name,
      role,
      status: "pending",
    });

    return NextResponse.json({
      ok: true,
      member: {
        id: member._id.toString(),
        email: member.email,
        name: member.name || member.email.split("@")[0],
        role: toTitleCase(member.role),
        status: "Pending",
      },
    });
  } catch (error) {
    return handleApiError(error);
  }
}
