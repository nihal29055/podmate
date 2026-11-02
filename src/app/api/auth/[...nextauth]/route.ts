import { NextResponse, NextRequest } from "next/server";
import { currentUserMock } from "@/lib/db/mock-store";

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const path = url.pathname;

  if (path.includes("/session")) {
    return NextResponse.json({
      user: {
        id: currentUserMock.id,
        name: currentUserMock.name,
        email: currentUserMock.email,
        image: currentUserMock.avatar,
        company: currentUserMock.company,
        verified: currentUserMock.workEmailVerified,
      },
      expires: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    });
  }

  if (path.includes("/csrf")) {
    return NextResponse.json({ csrfToken: "demo-csrf-token-123456" });
  }

  if (path.includes("/providers")) {
    return NextResponse.json({
      google: { id: "google", name: "Google", type: "oauth" },
      linkedin: { id: "linkedin", name: "LinkedIn", type: "oauth" },
      credentials: { id: "credentials", name: "Work Email OTP", type: "credentials" },
    });
  }

  return NextResponse.json({ ok: true, status: "authenticated" });
}

export async function POST(request: NextRequest) {
  return NextResponse.json({
    url: "/dashboard/my-listings",
    ok: true,
  });
}
