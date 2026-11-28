import { NextResponse, NextRequest } from "next/server";
import { ConnectionsRepository } from "@/lib/db/connections-repository";

export async function POST(request: NextRequest) {
  try {
    const { requestId, action } = await request.json();

    if (!requestId || !action) {
      return NextResponse.json(
        { error: "Request ID and action (accepted/declined) are required." },
        { status: 400 }
      );
    }

    const updated = await ConnectionsRepository.respond(requestId, action);

    if (action === "accepted") {
      return NextResponse.json({
        success: true,
        status: "accepted",
        request: updated,
        message: "Connect request accepted! Direct communication unlocked.",
        whatsappUnlocked: true,
        whatsappNumber: updated?.whatsappNumber || "+91 98765 43210",
      });
    }

    return NextResponse.json({
      success: true,
      status: "declined",
      request: updated,
      message: "Connect request declined.",
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Failed to update connection request." },
      { status: 500 }
    );
  }
}
