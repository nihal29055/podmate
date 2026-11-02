import { NextResponse, NextRequest } from "next/server";
import { isCorporateEmail, extractCompanyFromEmail } from "@/lib/auth/domain-blacklist";

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!isCorporateEmail(email)) {
      return NextResponse.json(
        {
          error:
            "Personal email domains (Gmail, Yahoo, Outlook, etc.) cannot be used for corporate verification. Please enter your official work email (e.g. name@capgemini.com).",
        },
        { status: 422 }
      );
    }

    const company = extractCompanyFromEmail(email);

    // In mock/development, simulated OTP is 123456
    return NextResponse.json({
      success: true,
      message: `A 6-digit verification code has been dispatched to ${email}.`,
      company,
      demoOtp: "123456",
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to process corporate OTP request." },
      { status: 500 }
    );
  }
}
