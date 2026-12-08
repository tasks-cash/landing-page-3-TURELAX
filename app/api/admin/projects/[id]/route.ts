import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db/mongodb";
import { Project } from "@/lib/models/Project";
import { User } from "@/lib/models/User";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { parseJsonBody } from "@/lib/api/validate";
import { badRequest, notFound } from "@/lib/api/errors";
import { serializeProject } from "@/lib/serializers/client";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(req: NextRequest, context: RouteContext) {
  try {
    requireAdminFromRequest(req);
    await connectDB();
    const { id } = await context.params;
    if (!mongoose.isValidObjectId(id)) return notFound("Project not found");

    const project = await Project.findById(id);
    if (!project) return notFound("Project not found");

    const client = await User.findById(project.clientId).select("name");
    return NextResponse.json({
      ok: true,
      project: serializeProject(project, client?.name),
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}

export async function PATCH(req: NextRequest, context: RouteContext) {
  try {
    requireAdminFromRequest(req);
    await connectDB();
    const { id } = await context.params;
    const body = await parseJsonBody<Record<string, unknown>>(req);
    if (!body) return badRequest("Invalid request body");
    if (!mongoose.isValidObjectId(id)) return notFound("Project not found");

    const project = await Project.findById(id);
    if (!project) return notFound("Project not found");

    if (typeof body.name === "string") project.name = body.name.trim();
    if (typeof body.description === "string") project.description = body.description;
    if (typeof body.status === "string") project.status = body.status.toLowerCase();
    if (typeof body.progress === "number") project.progress = body.progress;
    if (typeof body.deadline === "string") project.deadline = body.deadline;
    if (typeof body.budget === "number") project.budget = body.budget;
    if (typeof body.livePreviewUrl === "string") project.livePreviewUrl = body.livePreviewUrl;
    if (typeof body.notes === "string") project.notes = body.notes;
    if (Array.isArray(body.milestones)) project.milestones = body.milestones;
    if (Array.isArray(body.tasks)) project.tasks = body.tasks;

    await project.save();
    const client = await User.findById(project.clientId).select("name");
    return NextResponse.json({
      ok: true,
      project: serializeProject(project, client?.name),
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}
