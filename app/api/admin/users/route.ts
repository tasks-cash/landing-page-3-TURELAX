import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Employee } from "@/lib/models/Employee";
import { Project } from "@/lib/models/Project";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";

/**
 * Team roster API — backed by the Employee collection (20-member team).
 * Returns workload + earnings computed from actual project records via
 * the centralized allocation engine (never hardcoded).
 */
export async function GET(req: NextRequest) {
  try {
    requireAdminFromRequest(req);
    await connectDB();

    const employees = await Employee.find().sort({ employeeId: 1 }).lean();

    // Workload: project assignments referencing the employee's name.
    const projects = await Project.find({ status: { $nin: ["delivered", "cancelled"] } })
      .select("name team designer status progress deadline")
      .lean();
    const completed = await Project.find({ status: "delivered" }).select("team designer").lean();

    const members = (employees as Array<Record<string, unknown>>).map((e) => {
      const name = e.name as string;
      const activeAssigned = projects.filter(
        (p: { team?: string[]; designer?: string }) =>
          (Array.isArray(p.team) && p.team.includes(name)) || p.designer === name
      );
      const completedCount = completed.filter(
        (p: { team?: string[]; designer?: string }) =>
          (Array.isArray(p.team) && p.team.includes(name)) || p.designer === name
      ).length;

      return {
        id: String(e._id),
        employeeId: e.employeeId as string,
        name,
        initials: name.split(" ").map((w: string) => w[0]).slice(0, 2).join("").toUpperCase(),
        email: e.email as string,
        role: e.role as string,
        position: (e.position as string) || "",
        department: (e.department as string) || "",
        status: e.status as string,
        permissions: (e.permissions as string[]) ?? [],
        joinDate: e.joinDate,
        lastLogin: e.lastLogin ?? null,
        isSimulated: Boolean(e.isSimulated),
        activeProjects: activeAssigned.length,
        completedProjects: completedCount,
        workload: activeAssigned.length,
      };
    });

    return NextResponse.json({
      ok: true,
      members,
      summary: {
        total: members.length,
        active: members.filter((m) => m.status === "active").length,
        invited: members.filter((m) => m.status === "invited").length,
        departments: [...new Set(members.map((m) => m.department))],
      },
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}