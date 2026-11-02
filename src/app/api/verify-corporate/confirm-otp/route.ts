import { NextResponse, NextRequest } from "next/server";
import { extractCompanyFromEmail } from "@/lib/auth/domain-blacklist";

export async function POST(request: NextRequest) {
  try {
    const { email, otp } = await request.json();

    if (!email || !otp) {
      return NextResponse.json(
        { error: "Email and verification OTP are required." },
        { status: 400 }
      );
    }

    // Demo check
    if (otp !== "123456" && otp.length !== 6) {
      return NextResponse.json(
        { error: "Invalid OTP code. Please enter the 6-digit code received (Demo OTP is 123456)." },
        { status: 400 }
      );
    }

    const company = extractCompanyFromEmail(email);

    return NextResponse.json({
      success: true,
      verified: true,
      company,
      badge: `${company} Verified ✓`,
      message: `Congratulations! Your identity has been verified as an employee of ${company}.`,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to confirm corporate OTP." },
      { status: 500 }
    );
  }
}
