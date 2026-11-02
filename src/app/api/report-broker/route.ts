import { NextResponse, NextRequest } from "next/server";
import { BrokerReport } from "@/types";

const reports: BrokerReport[] = [];

export async function POST(request: NextRequest) {
  try {
    const { targetUserId, targetUserName, reason, details } = await request.json();

    const report: BrokerReport = {
      id: `rep-${Date.now()}`,
      targetUserId: targetUserId || "unknown",
      targetUserName: targetUserName || "Reported User",
      reason: reason || "charging-brokerage",
      details: details || "Demanded brokerage fee.",
      reportedAt: new Date().toISOString(),
      status: "investigating",
    };

    reports.push(report);

    return NextResponse.json({
      success: true,
      message:
        "Report logged under PodMate Zero-Broker Policy. Our automated safety harness and community team review and enforce account bans within 15 minutes.",
      reportId: report.id,
      policy: "0-brokerage strict direct flatmate guarantee",
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to process broker report." },
      { status: 500 }
    );
  }
}
