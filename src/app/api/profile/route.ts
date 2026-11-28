import { NextRequest, NextResponse } from "next/server";
import { ProfileRepository } from "@/lib/db/profile-repository";

export async function GET() {
  const profile = await ProfileRepository.getProfile();
  return NextResponse.json({
    success: true,
    profile,
  });
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const updated = await ProfileRepository.updateProfile(body);
    return NextResponse.json({
      success: true,
      profile: updated,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Failed to update profile." },
      { status: 500 }
    );
  }
}
