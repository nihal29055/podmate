import { NextResponse, NextRequest } from "next/server";
import { initialMockListings } from "@/lib/db/mock-store";
import { Listing } from "@/types";

let currentListings: Listing[] = [...initialMockListings];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.toLowerCase();
  const techPark = searchParams.get("techPark");
  const maxRent = searchParams.get("maxRent");
  const femaleOnly = searchParams.get("femaleOnly") === "true";

  let results = [...currentListings];

  if (q) {
    results = results.filter(
      (l) =>
        l.title.toLowerCase().includes(q) ||
        l.location.toLowerCase().includes(q) ||
        l.company.toLowerCase().includes(q) ||
        l.society.toLowerCase().includes(q)
    );
  }

  if (techPark && techPark !== "all") {
    results = results.filter((l) => l.techParkSlug === techPark || l.location.toLowerCase().includes(techPark.toLowerCase()));
  }

  if (maxRent) {
    const rentNum = parseInt(maxRent, 10);
    if (!isNaN(rentNum)) {
      results = results.filter((l) => {
        const val = typeof l.rent === "number" ? l.rent : parseInt(String(l.rent).replace(/[^0-9]/g, ""), 10);
        return val <= rentNum;
      });
    }
  }

  if (femaleOnly) {
    results = results.filter((l) =>
      l.preferences.some((p) => p.toLowerCase().includes("female"))
    );
  }

  return NextResponse.json({
    success: true,
    count: results.length,
    listings: results,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const newListing: Listing = {
      id: Date.now().toString(),
      title: body.title || "Spacious Room in Gated Society",
      rent: Number(body.rent) || 12000,
      deposit: Number(body.deposit) || 25000,
      location: body.location || "Whitefield, Bengaluru",
      society: body.society || "Prestige Shantiniketan",
      citySlug: "bengaluru",
      techParkSlug: body.techParkSlug || "itpl-whitefield",
      roomType: body.roomType || "private",
      amenities: body.amenities || ["Wi-Fi", "AC", "Modular Kitchen"],
      preferences: body.preferences || ["Non-smoker"],
      roomImage:
        body.roomImage ||
        "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80",
      images: body.images || [
        "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80",
      ],
      flatmateId: body.flatmateId || "user-current",
      flatmateName: body.flatmateName || "Rahul Verma",
      flatmateAvatar:
        body.flatmateAvatar ||
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      flatmateRole: body.flatmateRole || "Senior Lead Consultant",
      company: body.company || "Capgemini",
      verified: true,
      matchScore: 98,
      isBoosted: true,
      description: body.description || "Clean, peaceful flat with verified roommates.",
      createdAt: new Date().toISOString(),
    };

    currentListings.unshift(newListing);

    return NextResponse.json(
      { success: true, listing: newListing },
      { status: 201 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to create listing." },
      { status: 500 }
    );
  }
}
