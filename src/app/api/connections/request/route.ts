import { NextResponse, NextRequest } from "next/server";
import { ConnectionsRepository } from "@/lib/db/connections-repository";

export async function GET() {
  const requests = await ConnectionsRepository.getAll();
  return NextResponse.json({
    success: true,
    requests,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const newReq = await ConnectionsRepository.create(body);

    return NextResponse.json({
      success: true,
      message: "Connect request sent directly to flatmate.",
      request: newReq,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Failed to submit connection request." },
      { status: 500 }
    );
  }
}
