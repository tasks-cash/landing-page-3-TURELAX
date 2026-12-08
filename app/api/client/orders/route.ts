import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Order } from "@/lib/models/Order";
import { User } from "@/lib/models/User";
import { requireClientSession } from "@/lib/auth/require-client";
import { handleApiError, serviceUnavailable } from "@/lib/api/errors";
import { serializeOrder } from "@/lib/serializers/client";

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
    const orders = await Order.find({ clientId: session.sub }).sort({ createdAt: -1 });
    return NextResponse.json({
      ok: true,
      orders: orders.map((o) => serializeOrder(o, user?.name)),
    });
  } catch (error) {
    return handleApiError(error);
  }
}
