import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Project } from "@/lib/models/Project";
import { Order } from "@/lib/models/Order";
import { User } from "@/lib/models/User";
import { requireClientSession } from "@/lib/auth/require-client";
import { parseJsonBody, isNonEmptyString } from "@/lib/api/validate";
import { badRequest, handleApiError, serviceUnavailable } from "@/lib/api/errors";
import { serializeProject } from "@/lib/serializers/client";
import { createNotification } from "@/lib/services/notifications";
import { formatDate } from "@/lib/utils/format";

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
    const user = await User.findById(session.sub).select("name");
    const projects = await Project.find({ clientId: session.sub }).sort({ createdAt: -1 });
    return NextResponse.json({
      ok: true,
      projects: projects.map((p) => serializeProject(p, user?.name)),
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

  const name = isNonEmptyString(body.name) ? body.name.trim() : null;
  const service = isNonEmptyString(body.service) ? body.service.trim() : null;
  const description = isNonEmptyString(body.description) ? body.description.trim() : "";

  if (!name || !service) {
    return badRequest("Project name and service are required");
  }

  try {
    await connectDB();
  } catch {
    return serviceUnavailable();
  }

  try {
    const user = await User.findById(session.sub).select("name");
    const project = await Project.create({
      clientId: session.sub,
      name,
      service,
      description,
      status: "planning",
      progress: 0,
      deadline: isNonEmptyString(body.deadline) ? body.deadline : "",
      startDate: formatDate(new Date()),
      budgetRange: isNonEmptyString(body.budget) ? body.budget : "",
      budget: typeof body.budgetAmount === "number" ? body.budgetAmount : 0,
      team: ["Project Manager"],
      milestones: [
        {
          title: "Project Created",
          date: formatDate(new Date()),
          status: "done",
        },
      ],
    });

    await Order.create({
      clientId: session.sub,
      projectId: project._id,
      service: name,
      pkg: isNonEmptyString(body.pkg) ? body.pkg : "Standard",
      amount: typeof body.budgetAmount === "number" ? body.budgetAmount : 0,
      status: "pending",
      requirements: description ? [description] : [],
    });

    await createNotification(
      session.sub,
      "project",
      "New project created",
      `${name} has been added to your projects.`,
      project._id.toString()
    );

    return NextResponse.json({
      ok: true,
      project: serializeProject(project, user?.name),
    });
  } catch (error) {
    return handleApiError(error);
  }
}
