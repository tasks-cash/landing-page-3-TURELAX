import { connectDB } from "@/lib/db/mongodb";

export async function withDb<T>(handler: () => Promise<T>): Promise<T> {
  try {
    await connectDB();
    return await handler();
  } catch (error) {
    console.error("[DB Error]", error);
    throw error;
  }
}
