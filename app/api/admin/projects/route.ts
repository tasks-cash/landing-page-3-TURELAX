import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Project } from "@/lib/models/Project";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { serializeProject } from "@/lib/serializers/client";
import { buildClientNameMap, resolveClientName } from "@/lib/admin/helpers";

export async function GET(req: NextRequest) {
  try {
    requireAdminFromRequest(req);
    await connectDB();

    const status = req.nextUrl.searchParams.get("status");
    const q = req.nextUrl.searchParams.get("q")?.trim().toLowerCase() || "";

    const query: Record<string, unknown> = {};
    if (status && status !== "All") {
      query.status = status.toLowerCase();
    }

    const projects = await Project.find(query).sort({ createdAt: -1 }).limit(200);
    const nameMap = await buildClientNameMap(projects.map((p) => p.clientId));

    let rows = projects.map((p) => serializeProject(p, resolveClientName(nameMap, p.clientId)));

    if (q) {
      rows = rows.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.client.toLowerCase().includes(q) ||
          p.status.toLowerCase().includes(q)
      );
    }

    return NextResponse.json({ ok: true, projects: rows });
  } catch (error) {
    return authErrorResponse(error);
  }
}
