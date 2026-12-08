import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Order } from "@/lib/models/Order";
import { Project } from "@/lib/models/Project";
import { SupportTicket } from "@/lib/models/SupportTicket";
import { Message } from "@/lib/models/Message";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";

/**
 * Sidebar counter badges — one consistent, database-driven source so the
 * sidebar and dashboard always agree within the same reporting scope.
 *
 * Badge semantics (pending work, never raw totals):
 *   projects  → active projects requiring attention (not delivered/cancelled)
 *   orders    → orders requiring administrative action (pending/accepted/review/revision)
 *   support   → open support tickets (Open / In Progress / Pending)
 *   messages  → unread messages
 */
export async function GET(req: NextRequest) {
  try {
    requireAdminFromRequest(req);
    await connectDB();

    const [projects, orders, support, messages] = await Promise.all([
      Project.countDocuments({
        status: { $nin: ["delivered", "cancelled"] },
      }),
      Order.countDocuments({
        status: { $in: ["pending", "accepted", "review", "revision_requested"] },
      }),
      SupportTicket.countDocuments({
        status: { $in: ["open", "pending"] },
      }),
      Message.countDocuments({ read: false }),
    ]);

    return NextResponse.json({
      ok: true,
      counters: {
        projects: { value: projects, label: "Active projects requiring attention" },
        orders: { value: orders, label: "Orders requiring administrative action" },
        support: { value: support, label: "Open support tickets" },
        messages: { value: messages, label: "Unread messages" },
      },
    });
  } catch (error) {
    return authErrorResponse(error);
  }
}