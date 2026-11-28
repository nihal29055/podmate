import { NextResponse, NextRequest } from "next/server";
import { ListingsRepository } from "@/lib/db/listings-repository";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") || undefined;
  const techPark = searchParams.get("techPark") || undefined;
  const maxRentParam = searchParams.get("maxRent");
  const maxRent = maxRentParam ? parseInt(maxRentParam, 10) : undefined;
  const femaleOnly = searchParams.get("femaleOnly") === "true";
  const citySlug = searchParams.get("citySlug") || undefined;

  const results = await ListingsRepository.getAll({
    q,
    techPark,
    maxRent,
    femaleOnly,
    citySlug,
  });

  return NextResponse.json({
    success: true,
    count: results.length,
    listings: results,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const created = await ListingsRepository.create(body);

    return NextResponse.json(
      { success: true, listing: created },
      { status: 201 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Failed to create listing." },
      { status: 500 }
    );
  }
}
