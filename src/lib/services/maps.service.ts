import { TECH_PARKS } from "@/lib/constants/tech-parks";
import { calculateDistance, estimateCommuteTimeMinutes } from "@/lib/db/geo-queries";

export interface GeoLocation {
  name: string;
  lat: number;
  lng: number;
}

export async function geocodeAddress(query: string): Promise<GeoLocation | null> {
  const match = TECH_PARKS.find(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.area.toLowerCase().includes(query.toLowerCase())
  );

  if (match) {
    return {
      name: match.name,
      lat: match.coords.lat,
      lng: match.coords.lng,
    };
  }

  // Default central Bangalore fallback
  return {
    name: "Bengaluru, Karnataka",
    lat: 12.9716,
    lng: 77.5946,
  };
}

export function getCorridorCommuteSummary(techParkSlug: string) {
  const park = TECH_PARKS.find((p) => p.slug === techParkSlug) || TECH_PARKS[0];
  return {
    parkName: park.name,
    area: park.area,
    metroStation: park.metroStation,
    companies: park.companies,
    avgRent: park.avgRent,
  };
}

