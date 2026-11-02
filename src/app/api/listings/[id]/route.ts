import { NextResponse, NextRequest } from "next/server";
import { initialMockListings } from "@/lib/db/mock-store";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const item = initialMockListings.find((l) => l.id === id);

  if (!item) {
    return NextResponse.json({ error: "Listing not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true, listing: item });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  return NextResponse.json({
    success: true,
    message: `Listing ${id} deleted successfully.`,
  });
}
