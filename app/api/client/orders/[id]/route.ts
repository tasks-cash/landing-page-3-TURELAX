import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db/mongodb";
import { Order } from "@/lib/models/Order";
import { User } from "@/lib/models/User";
import { requireClientSession } from "@/lib/auth/require-client";
import { handleApiError, notFound, serviceUnavailable } from "@/lib/api/errors";
import { serializeOrder } from "@/lib/serializers/client";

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
    const query = mongoose.isValidObjectId(id)
      ? { _id: id, clientId: session.sub }
      : { clientId: session.sub };

    const orders = await Order.find(query).sort({ createdAt: -1 });
    const order = mongoose.isValidObjectId(id)
      ? orders[0]
      : orders.find((o) => o._id.toString().slice(-6).toUpperCase() === id.toUpperCase());

    if (!order) return notFound("Order not found");

    const user = await User.findById(session.sub).select("name");
    return NextResponse.json({
      ok: true,
      order: serializeOrder(order, user?.name),
    });
  } catch (error) {
    return handleApiError(error);
  }
}
