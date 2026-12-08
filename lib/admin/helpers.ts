import { Types } from "mongoose";
import { User } from "@/lib/models/User";

export async function buildClientNameMap(clientIds: Types.ObjectId[]) {
  const users = await User.find({ _id: { $in: clientIds } }).select("name");
  return new Map(users.map((u) => [u._id.toString(), u.name as string]));
}

export function resolveClientName(map: Map<string, string>, clientId: unknown) {
  if (!clientId) return "";
  return map.get(String(clientId)) || "";
}
