import { TECH_PARKS } from "@/lib/constants/tech-parks";

export interface Coordinates {
  lat: number;
  lng: number;
}

// Haversine distance in kilometers
export function calculateDistance(
  coord1: Coordinates,
  coord2: Coordinates
): number {
  const toRad = (x: number) => (x * Math.PI) / 180;
  const R = 6371; // Earth radius in km

  const dLat = toRad(coord2.lat - coord1.lat);
  const dLon = toRad(coord2.lng - coord1.lng);
  const lat1 = toRad(coord1.lat);
  const lat2 = toRad(coord2.lat);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(lat1) * Math.cos(lat2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return Math.round(R * c * 10) / 10;
}

export function estimateCommuteTimeMinutes(distanceKm: number): number {
  // Average Bangalore traffic speed ~ 15 km/h
  const speedKmH = 15;
  const timeMinutes = Math.round((distanceKm / speedKmH) * 60);
  return Math.max(5, timeMinutes);
}

export function findNearestTechPark(coord: Coordinates) {
  let nearest = TECH_PARKS[0];
  let minDistance = Infinity;

  for (const park of TECH_PARKS) {
    const dist = calculateDistance(coord, park.coords);
    if (dist < minDistance) {
      minDistance = dist;
      nearest = park;
    }
  }

  return {
    park: nearest,
    distanceKm: minDistance,
    estimatedMinutes: estimateCommuteTimeMinutes(minDistance),
  };
}

