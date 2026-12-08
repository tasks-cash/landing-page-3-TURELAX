import { NextResponse } from "next/server";

export async function GET() {
  const services = {
    api: "healthy",
    mongodb: process.env.MONGODB_URI ? "configured" : "not configured",
    redis: process.env.REDIS_URL ? "configured" : "not configured",
  };

  return NextResponse.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    services,
  });
}
