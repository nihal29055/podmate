import { NextResponse, NextRequest } from "next/server";
import { initialMockRequests } from "@/lib/db/mock-store";
import { ConnectionRequest } from "@/types";

let requests: ConnectionRequest[] = [...initialMockRequests];

export async function GET() {
  return NextResponse.json({
    success: true,
    requests,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const newReq: ConnectionRequest = {
      id: `req-${Date.now()}`,
      listingId: body.listingId || "1",
      listingTitle: body.listingTitle || "Room in Gated Society",
      society: body.society || "Prestige Shantiniketan",
      senderId: body.senderId || "user-current",
      senderName: body.senderName || "Rahul Verma",
      senderCompany: body.senderCompany || "Capgemini",
      senderAvatar:
        body.senderAvatar ||
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      senderRole: body.senderRole || "Senior Lead Consultant",
      message:
        body.message ||
        "Hi, I would love to connect and view the room this week!",
      status: "pending",
      whatsappNumber: body.whatsappNumber || "+91 99887 76655",
      createdAt: new Date().toISOString(),
    };

    requests.unshift(newReq);

    return NextResponse.json({
      success: true,
      message: "Connect request sent directly to flatmate.",
      request: newReq,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to submit connection request." },
      { status: 500 }
    );
  }
}
