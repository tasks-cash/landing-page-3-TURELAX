import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { ProjectMilestone } from "@/lib/models/ProjectMilestone";
import { Project } from "@/lib/models/Project";
import { requireClientSession } from "@/lib/auth/require-client";
import { handleApiError, serviceUnavailable } from "@/lib/api/errors";
import { toTitleCase } from "@/lib/utils/format";

export async function GET() {
  let session;
  try { session = await requireClientSession(); } catch (e) { return handleApiError(e); }
  try { await connectDB(); } catch { return serviceUnavailable(); }
  try {
    let milestones = await ProjectMilestone.find({ clientId: session.sub }).sort({ createdAt: -1 });
    if (milestones.length === 0) {
      const projects = await Project.find({ clientId: session.sub });
      for (const p of projects) {
        for (const m of p.milestones || []) {
          await ProjectMilestone.findOneAndUpdate(
            { projectId: p._id, title: m.title },
            {
              projectId: p._id,
              clientId: session.sub,
              title: m.title,
              description: m.description,
              dueDate: m.date,
              status: m.status === "done" ? "completed" : m.status === "current" ? "in_progress" : "pending",
              progress: m.status === "done" ? 100 : m.status === "current" ? 50 : 0,
            },
            { upsert: true }
          );
        }
      }
      milestones = await ProjectMilestone.find({ clientId: session.sub }).sort({ createdAt: -1 });
    }
    const projects = await Project.find({ clientId: session.sub }).select("name");
    const projectMap = Object.fromEntries(projects.map((p) => [p._id.toString(), p.name]));
    return NextResponse.json({
      ok: true,
      milestones: milestones.map((m) => ({
        id: m._id.toString(),
        projectId: m.projectId.toString(),
        projectName: projectMap[m.projectId.toString()] || "Project",
        title: m.title,
        description: m.description || "",
        dueDate: m.dueDate || "",
        status: toTitleCase(m.status),
        progress: m.progress,
      })),
    });
  } catch (e) { return handleApiError(e); }
}
