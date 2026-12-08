import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { User } from "@/lib/models/User";
import { Project } from "@/lib/models/Project";
import { Invoice } from "@/lib/models/Invoice";
import { Payment } from "@/lib/models/Payment";
import { SupportTicket } from "@/lib/models/SupportTicket";
import { Contact } from "@/lib/models/Contact";
import { requireAdminSession } from "@/lib/auth/require-admin";
import { handleApiError, serviceUnavailable } from "@/lib/api/errors";

export async function GET() {
  try {
    await requireAdminSession();
  } catch (e) {
    return handleApiError(e);
  }
  try {
    await connectDB();
  } catch {
    return serviceUnavailable();
  }
  try {
    const [clients, projects, invoices, payments, tickets, contacts] = await Promise.all([
      User.countDocuments({ role: "client" }),
      Project.countDocuments(),
      Invoice.countDocuments(),
      Payment.countDocuments({ status: "completed" }),
      SupportTicket.countDocuments({ status: { $in: ["open", "pending"] } }),
      Contact.countDocuments({ status: "new" }),
    ]);
    const revenue = await Payment.aggregate([
      { $match: { status: "completed" } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);
    return NextResponse.json({
      ok: true,
      analytics: {
        clients,
        projects,
        invoices,
        payments,
        openTickets: tickets,
        newContacts: contacts,
        revenue: revenue[0]?.total ?? 0,
      },
    });
  } catch (e) {
    return handleApiError(e);
  }
}
