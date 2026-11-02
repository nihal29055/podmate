import { NextResponse, NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { requestId, action } = await request.json();

    if (!requestId || !action) {
      return NextResponse.json(
        { error: "Request ID and action (accepted/declined) are required." },
        { status: 400 }
      );
    }

    if (action === "accepted") {
      return NextResponse.json({
        success: true,
        status: "accepted",
        message:
          "Connect request accepted! Direct communication unlocked. You can now chat and connect on WhatsApp.",
        whatsappUnlocked: true,
        whatsappNumber: "+91 98765 43210",
      });
    }

    return NextResponse.json({
      success: true,
      status: "declined",
      message: "Connect request declined.",
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to update connection request." },
      { status: 500 }
    );
  }
}
