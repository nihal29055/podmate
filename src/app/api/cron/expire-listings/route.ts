import { NextRequest, NextResponse } from "next/server";
import { ListingsRepository } from "@/lib/db/listings-repository";

export async function GET(request: NextRequest) {
  return handleExpiry(request);
}

export async function POST(request: NextRequest) {
  return handleExpiry(request);
}

async function handleExpiry(request: NextRequest) {
  const cronSecret = process.env.CRON_SECRET;
  const authHeader = request.headers.get("authorization");

  // Protect endpoint if a secret is configured in environment
  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json(
      { error: "Unauthorized: Invalid or missing CRON_SECRET" },
      { status: 401 }
    );
  }

  try {
    const { expiredCount, cutoffDate } = await ListingsRepository.expireStale(30);

    return NextResponse.json({
      success: true,
      message: `Cleaned up ${expiredCount} stale listings older than 30 days.`,
      expiredCount,
      cutoffDate,
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Failed to expire stale listings" },
      { status: 500 }
    );
  }
}
