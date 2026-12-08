import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Project } from "@/lib/models/Project";
import { User } from "@/lib/models/User";
import { requireClientSession } from "@/lib/auth/require-client";
import { handleApiError, notFound, serviceUnavailable } from "@/lib/api/errors";
import { serializeProject } from "@/lib/serializers/client";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_req: Request, context: RouteContext) {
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
    const project = await Project.findOne({ _id: id, clientId: session.sub });
    if (!project) return notFound("Project not found");

    const user = await User.findById(session.sub).select("name");
    return NextResponse.json({
      ok: true,
      project: serializeProject(project, user?.name),
    });
  } catch (error) {
    return handleApiError(error);
  }
}
