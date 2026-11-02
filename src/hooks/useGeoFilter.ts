import { useMemo } from "react";
import { Listing } from "@/types";

export function useGeoFilter(listings: Listing[], targetCorridor: string, maxRent?: number) {
  return useMemo(() => {
    let result = [...listings];

    if (targetCorridor && targetCorridor !== "all") {
      const lower = targetCorridor.toLowerCase();
      result = result.filter(
        (l) =>
          l.techParkSlug === targetCorridor ||
          l.location.toLowerCase().includes(lower) ||
          l.society.toLowerCase().includes(lower)
      );
    }

    if (maxRent && maxRent > 0) {
      result = result.filter((l) => {
        const val = typeof l.rent === "number" ? l.rent : parseInt(String(l.rent).replace(/[^0-9]/g, ""), 10);
        return val <= maxRent;
      });
    }

    return result;
  }, [listings, targetCorridor, maxRent]);
}

