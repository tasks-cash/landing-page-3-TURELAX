import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { TeamMember } from "@/lib/models/TeamMember";
import { requireClientSession } from "@/lib/auth/require-client";
import { parseJsonBody, isNonEmptyString } from "@/lib/api/validate";
import { badRequest, handleApiError, notFound, serviceUnavailable } from "@/lib/api/errors";
import { toTitleCase } from "@/lib/utils/format";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, context: RouteContext) {
  let session;
  try {
    session = await requireClientSession();
  } catch (error) {
    return handleApiError(error);
  }

  const { id } = await context.params;
  const body = await parseJsonBody<Record<string, unknown>>(req);
  if (!body) return badRequest("Invalid request body");

  try {
    await connectDB();
  } catch {
    return serviceUnavailable();
  }

  try {
    const member = await TeamMember.findOne({ _id: id, ownerId: session.sub });
    if (!member) return notFound("Team member not found");

    if (isNonEmptyString(body.role)) {
      const role = body.role.toLowerCase();
      if (!["viewer", "manager", "billing", "technical"].includes(role)) {
        return badRequest("Invalid role");
      }
      member.role = role as typeof member.role;
    }
    if (isNonEmptyString(body.name)) member.name = body.name.trim();

    await member.save();

    return NextResponse.json({
      ok: true,
      member: {
        id: member._id.toString(),
        email: member.email,
        name: member.name,
        role: toTitleCase(member.role),
        status: toTitleCase(member.status),
      },
    });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(_req: Request, context: RouteContext) {
  let session;
  try {
    session = await requireClientSession();
  } catch (error) {
    return handleApiError(error);
  }

  const { id } = await context.params;

  try {
    await connectDB();
  } catch {
    return serviceUnavailable();
  }

  try {
    const result = await TeamMember.findOneAndDelete({ _id: id, ownerId: session.sub });
    if (!result) return notFound("Team member not found");
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleApiError(error);
  }
}
