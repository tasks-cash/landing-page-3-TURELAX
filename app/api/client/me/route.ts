import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { User } from "@/lib/models/User";
import { ClientProfile } from "@/lib/models/ClientProfile";
import { Project } from "@/lib/models/Project";
import { Payment } from "@/lib/models/Payment";
import { requireClientSession } from "@/lib/auth/require-client";
import { serializeClientMe } from "@/lib/serializers/client";
import { handleApiError, notFound, serviceUnavailable } from "@/lib/api/errors";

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
    const user = await User.findById(session.sub).select("-password");
    if (!user) return notFound("User not found");

    const profile = await ClientProfile.findOne({ userId: user._id });
    const clientId = user._id;

    const [projectsCount, payments] = await Promise.all([
      Project.countDocuments({ clientId }),
      Payment.find({ clientId, status: "completed" }).select("amount"),
    ]);

    const totalSpent = payments.reduce((sum, p) => sum + (p.amount || 0), 0);
    const data = serializeClientMe(user, profile);
    data.projectsCount = projectsCount;
    data.totalSpent = totalSpent;

    return NextResponse.json({ ok: true, client: data });
  } catch (error) {
    return handleApiError(error);
  }
}
