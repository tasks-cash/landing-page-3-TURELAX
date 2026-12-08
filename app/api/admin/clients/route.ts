import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { User } from "@/lib/models/User";
import { ClientProfile } from "@/lib/models/ClientProfile";
import { Project } from "@/lib/models/Project";
import { Payment } from "@/lib/models/Payment";
import { Order } from "@/lib/models/Order";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { serializeAdminClient } from "@/lib/serializers/admin";
import { composeDateTime, parseDateTimeInput } from "@/lib/admin/datetime";
import { round2 } from "@/lib/admin/finance";
import { isNonEmptyString, validateEmail, parseJsonBody } from "@/lib/api/validate";
import { badRequest, serverError } from "@/lib/api/errors";
import { logAdminActivity } from "@/lib/admin/activity";
import { hashPassword } from "@/lib/auth/password";

export async function GET(req: NextRequest) {
  try {
    requireAdminFromRequest(req);
    await connectDB();

    const status = req.nextUrl.searchParams.get("status");
    const q = req.nextUrl.searchParams.get("q")?.trim().toLowerCase() || "";
    const includeArchived = req.nextUrl.searchParams.get("includeArchived") === "true";

    const users = await User.find({ role: "client" }).sort({ createdAt: -1 }).lean();
    const ids = users.map((u) => u._id);
    const [profiles, orders, payments, projectCounts] = await Promise.all([
      ClientProfile.find({ userId: { $in: ids } }).lean(),
      Order.find({ clientId: { $in: ids } }).select("clientId amount status").lean(),
      Payment.find({ clientId: { $in: ids }, status: "completed" })
        .select("clientId amount kind")
        .lean(),
      Project.aggregate([
        { $match: { clientId: { $in: ids } } },
        { $group: { _id: "$clientId", count: { $sum: 1 } } },
      ]),
    ]);

    const profileMap = new Map(profiles.map((p) => [p.userId.toString(), p]));
    const projectMap = new Map(projectCounts.map((p: { _id: unknown; count: number }) => [String(p._id), p.count]));

    type Row = { ordersCount: number; totalInvoiced: number; netPaid: number };
    const statMap = new Map<string, Row>();
    for (const o of orders as Array<{ clientId: unknown; amount: number; status: string }>) {
      const key = String(o.clientId);
      const row = statMap.get(key) ?? { ordersCount: 0, totalInvoiced: 0, netPaid: 0 };
      row.ordersCount += 1;
      if (o.status !== "cancelled") row.totalInvoiced += o.amount || 0;
      statMap.set(key, row);
    }
    for (const p of payments as Array<{ clientId: unknown; amount: number; kind?: string }>) {
      const key = String(p.clientId);
      const row = statMap.get(key) ?? { ordersCount: 0, totalInvoiced: 0, netPaid: 0 };
      row.netPaid += p.kind === "refund" ? -(p.amount || 0) : p.amount || 0;
      statMap.set(key, row);
    }

    let clients = users.map((user) => {
      const id = user._id.toString();
      const profile = profileMap.get(id);
      const row = statMap.get(id);
      const totalInvoiced = round2(row?.totalInvoiced ?? 0);
      const totalPaid = round2(row?.netPaid ?? 0);
      return serializeAdminClient(user, profile, {
        projectsCount: projectMap.get(id) ?? 0,
        ordersCount: row?.ordersCount ?? 0,
        totalSpent: totalPaid,
        totalInvoiced,
        totalPaid,
        outstandingBalance: round2(Math.max(0, totalInvoiced - totalPaid)),
      });
    });

    if (!includeArchived) clients = clients.filter((c) => !c.archived);
    if (status && status !== "All") {
      clients = clients.filter((c) => c.status === status);
    }
    if (q) {
      clients = clients.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q) ||
          c.company.toLowerCase().includes(q) ||
          (c.city || "").toLowerCase().includes(q) ||
          (c.country || "").toLowerCase().includes(q)
      );
    }

    return NextResponse.json({ ok: true, clients });
  } catch (error) {
    return authErrorResponse(error);
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = requireAdminFromRequest(req);
    await connectDB();

    const body = await parseJsonBody<Record<string, unknown>>(req);
    if (!body) return badRequest("Invalid request body");

    const name = isNonEmptyString(body.name) ? body.name.trim() : null;
    const email = validateEmail(body.email);
    if (!name) return badRequest("Full name is required");
    if (!email) return badRequest("A valid email address is required");

    // Exact email match → clear warning (duplicate prevention without hard blocking:
    // the admin can re-submit with force:true to deliberately create anyway).
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing && body.force !== true) {
      return NextResponse.json(
        {
          error: `A customer with this email already exists (${existing.name}).`,
          duplicateOf: existing._id.toString(),
          requiresConfirmation: true,
        },
        { status: 409 }
      );
    }

    // Accidental double-submit protection: identical record created seconds ago.
    const recent = await User.findOne({
      email: email.toLowerCase(),
      name,
      createdAt: { $gte: new Date(Date.now() - 30_000) },
    });
    if (recent) {
      const profile = await ClientProfile.findOne({ userId: recent._id });
      return NextResponse.json({
        ok: true,
        client: serializeAdminClient(recent, profile),
        warning: "Customer was already created seconds ago — showing the existing record.",
      });
    }

    // Potential duplicate detection: same name (+ company when given).
    const company = isNonEmptyString(body.company) ? body.company.trim() : "";
    const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const nameDup = await User.findOne({
      role: "client",
      name: new RegExp(`^${esc(name)}$`, "i"),
      ...(company ? { company: new RegExp(`^${esc(company)}$`, "i") } : {}),
    });
    const warning = nameDup
      ? `A similar customer already exists (${nameDup.name}${company ? ` · ${company}` : ""}). Please verify this is a different person.`
      : undefined;

    const tempPassword = (await import("crypto")).randomBytes(16).toString("hex");

    // Business creation timestamp — admin-chosen date + time, defaults to now.
    // Kept separate from the audit `createdAt`, which mongoose manages.
    const registeredAt =
      composeDateTime(body.registeredDate as string, body.registeredTime as string) ||
      parseDateTimeInput(body.registeredDate as string) ||
      new Date();
    if (typeof body.registeredDate === "string" && body.registeredDate.trim() && !composeDateTime(body.registeredDate, body.registeredTime as string) && !parseDateTimeInput(body.registeredDate)) {
      return badRequest("Invalid customer creation date");
    }

    const user = await User.create({
      email: email.toLowerCase(),
      name,
      password: await hashPassword(tempPassword),
      role: "client",
      company: company || undefined,
      isActive: body.isActive !== false,
    });

    await ClientProfile.findOneAndUpdate(
      { userId: user._id },
      {
        $set: {
          phone: isNonEmptyString(body.phone) ? body.phone.trim() : "",
          country: isNonEmptyString(body.country) ? body.country.trim() : "",
          city: isNonEmptyString(body.city) ? body.city.trim() : "",
          address: isNonEmptyString(body.address) ? body.address.trim() : "",
          company,
          customerType: body.customerType === "Business" ? "Business" : "Individual",
          notes: isNonEmptyString(body.notes) ? body.notes : "",
          status: isNonEmptyString(body.status) ? body.status : "Active",
          registeredAt,
          billingAddress: {
            line1: isNonEmptyString(body.address) ? body.address.trim() : "",
            city: isNonEmptyString(body.city) ? body.city.trim() : "",
            country: isNonEmptyString(body.country) ? body.country.trim() : "",
          },
        },
      },
      { upsert: true }
    );

    await logAdminActivity({
      type: "customer",
      action: "New customer created",
      description: `${name} (${email})`,
      clientId: user._id.toString(),
      actorName: session.name,
      entityType: "customer",
      entityId: user._id.toString(),
    });

    const profile = await ClientProfile.findOne({ userId: user._id });
    return NextResponse.json(
      { ok: true, client: serializeAdminClient(user, profile), warning },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof Error && error.message.includes("E11000")) {
      return badRequest("A customer with this email already exists.");
    }
    console.error("[admin/clients POST]", error);
    return serverError();
  }
}
