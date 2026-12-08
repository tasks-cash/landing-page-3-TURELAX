import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db/mongodb";
import { User } from "@/lib/models/User";
import { ClientProfile } from "@/lib/models/ClientProfile";
import { Project } from "@/lib/models/Project";
import { Payment } from "@/lib/models/Payment";
import { Order } from "@/lib/models/Order";
import { requireAdminFromRequest, authErrorResponse } from "@/lib/auth/require-admin";
import { parseJsonBody, isNonEmptyString } from "@/lib/api/validate";
import { badRequest, notFound } from "@/lib/api/errors";
import { serializeAdminClient } from "@/lib/serializers/admin";
import { serializeOrder, serializePayment } from "@/lib/serializers/client";
import { computeOrderFinancials, round2, loadPaymentsByOrder } from "@/lib/admin/finance";
import { composeDateTime, parseDateTimeInput } from "@/lib/admin/datetime";
import { logAdminActivity } from "@/lib/admin/activity";

type RouteContext = { params: Promise<{ id: string }> };

async function loadClientBundle(id: string) {
  if (!mongoose.isValidObjectId(id)) return null;
  const user = await User.findOne({ _id: id, role: "client" });
  if (!user) return null;
  const profile = await ClientProfile.findOne({ userId: user._id });

  const [orders, payments, projectsCount] = await Promise.all([
    Order.find({ clientId: user._id }).sort({ orderDate: -1, createdAt: -1 }).lean(),
    Payment.find({ clientId: user._id }).sort({ date: -1 }).lean(),
    Project.countDocuments({ clientId: user._id }),
  ]);

  const payByOrder = await loadPaymentsByOrder(orders.map((o: { _id: unknown }) => o._id));

  let totalInvoiced = 0;
  let totalPaid = 0;
  const counts = { total: orders.length, completed: 0, active: 0, cancelled: 0, delivered: 0, pending: 0 };
  const serializedOrders = (orders as Array<Record<string, unknown>>).map((o) => {
    const fin = computeOrderFinancials((o.amount as number) || 0, payByOrder.get(String(o._id)) ?? []);
    if (o.status !== "cancelled") totalInvoiced += fin.total;
    totalPaid += fin.netReceived;
    const status = o.status as string;
    if (status === "completed") counts.completed += 1;
    else if (status === "cancelled") counts.cancelled += 1;
    else if (status === "delivered") counts.delivered += 1;
    else if (status === "pending") counts.pending += 1;
    else counts.active += 1;
    return serializeOrder(o, user.name as string, fin);
  });

  const serializedPayments = (payments as Array<Record<string, unknown>>).map((p) =>
    serializePayment(
      p,
      user.name as string,
      serializedOrders.find((so) => so._id === String(p.orderId))?.orderNumber
    )
  );

  const net = round2(totalPaid);
  const client = serializeAdminClient(user, profile, {
    projectsCount,
    ordersCount: counts.total,
    totalSpent: net,
    totalInvoiced: round2(totalInvoiced),
    totalPaid: net,
    outstandingBalance: round2(Math.max(0, totalInvoiced - totalPaid)),
  });

  return {
    client,
    orderStats: counts,
    orders: serializedOrders,
    payments: serializedPayments,
    totals: {
      totalInvoiced: round2(totalInvoiced),
      totalPaid: net,
      outstandingBalance: round2(Math.max(0, totalInvoiced - totalPaid)),
    },
  };
}

export async function GET(req: NextRequest, context: RouteContext) {
  try {
    requireAdminFromRequest(req);
    await connectDB();
    const { id } = await context.params;
    const bundle = await loadClientBundle(id);
    if (!bundle) return notFound("Client not found");
    return NextResponse.json({ ok: true, ...bundle });
  } catch (error) {
    return authErrorResponse(error);
  }
}

export async function PATCH(req: NextRequest, context: RouteContext) {
  try {
    const session = requireAdminFromRequest(req);
    await connectDB();
    const { id } = await context.params;
    const body = await parseJsonBody<Record<string, unknown>>(req);
    if (!body) return badRequest("Invalid request body");

    if (!mongoose.isValidObjectId(id)) return notFound("Client not found");
    const user = await User.findOne({ _id: id, role: "client" });
    if (!user) return notFound("Client not found");

    const changes: string[] = [];
    if (typeof body.name === "string" && body.name.trim()) {
      if (user.name !== body.name.trim()) changes.push("name");
      user.name = body.name.trim();
    }
    if (typeof body.email === "string" && body.email.trim()) {
      const email = body.email.trim().toLowerCase();
      if (email !== user.email) {
        const dup = await User.findOne({ email, _id: { $ne: user._id } });
        if (dup) return badRequest("Another customer already uses this email address.");
        changes.push("email");
        user.email = email;
      }
    }
    if (typeof body.isActive === "boolean") {
      if (user.isActive !== body.isActive) changes.push(body.isActive ? "activated" : "deactivated");
      user.isActive = body.isActive;
    }
    await user.save();

    const profileUpdates: Record<string, unknown> = {};
    const setIfChanged = (key: string, value: unknown) => {
      if (value !== undefined) {
        profileUpdates[key] = value;
        changes.push(key);
      }
    };
    if (typeof body.phone === "string") setIfChanged("phone", body.phone.trim());
    if (typeof body.company === "string") setIfChanged("company", body.company.trim());
    if (typeof body.country === "string") setIfChanged("country", body.country.trim());
    if (typeof body.city === "string") setIfChanged("city", body.city.trim());
    if (typeof body.address === "string") setIfChanged("address", body.address.trim());
    if (typeof body.customerType === "string" && ["Individual", "Business"].includes(body.customerType)) {
      setIfChanged("customerType", body.customerType);
    }
    if (typeof body.notes === "string") setIfChanged("notes", body.notes);
    if (typeof body.status === "string" && ["Active", "Pending", "Suspended", "Inactive", "Archived"].includes(body.status)) {
      setIfChanged("status", body.status);
      if (body.status === "Archived") {
        profileUpdates.archived = true;
        profileUpdates.archivedAt = new Date();
      } else if (body.status !== "Archived") {
        profileUpdates.archived = false;
      }
    }
    if (typeof body.archived === "boolean") {
      setIfChanged("archived", body.archived);
      profileUpdates.archivedAt = body.archived ? new Date() : null;
    }

    // Business creation timestamp (registeredAt): editable date + time.
    // Never touches the audit `createdAt`/`updatedAt` fields.
    if (body.registeredDate !== undefined || body.registeredTime !== undefined) {
      const next =
        composeDateTime(body.registeredDate as string, body.registeredTime as string) ||
        parseDateTimeInput(body.registeredDate as string);
      if (typeof body.registeredDate === "string" && body.registeredDate.trim() && !next) {
        return badRequest("Invalid customer creation date");
      }
      if (next) {
        profileUpdates.registeredAt = next;
        changes.push("creation date/time");
      }
    }

    if (Object.keys(profileUpdates).length > 0) {
      await ClientProfile.findOneAndUpdate(
        { userId: user._id },
        { $set: profileUpdates },
        { upsert: true }
      );
    }

    if (changes.length > 0) {
      await logAdminActivity({
        type: "customer",
        action: "Customer updated",
        description: `${user.name}: ${changes.join(", ")}`,
        clientId: user._id.toString(),
        actorName: session.name,
        entityType: "customer",
        entityId: user._id.toString(),
        metadata: { changes },
      });
    }

    const bundle = await loadClientBundle(id);
    return NextResponse.json({ ok: true, ...bundle });
  } catch (error) {
    return authErrorResponse(error);
  }
}
