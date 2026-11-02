import { NextResponse, NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  try {
    // Simulated upload response with high-resolution image URL
    const demoUrls = [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
    ];
    const randomUrl = demoUrls[Math.floor(Math.random() * demoUrls.length)];

    return NextResponse.json({
      success: true,
      url: randomUrl,
      message: "Image uploaded and optimized successfully.",
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to upload image." },
      { status: 500 }
    );
  }
}
