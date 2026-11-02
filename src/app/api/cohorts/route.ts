import { NextResponse } from "next/server";
import { TECH_PARKS } from "@/lib/constants/tech-parks";

export async function GET() {
  return NextResponse.json({
    success: true,
    cohorts: TECH_PARKS,
  });
}
