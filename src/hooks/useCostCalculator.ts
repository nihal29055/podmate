import { useMemo } from "react";

export interface CostBreakdownInput {
  baseRent: number;
  flatmateCount?: number;
  cookShare?: number;
  maidShare?: number;
  wifiShare?: number;
  electricityShare?: number;
}

export function useCostCalculator({
  baseRent,
  flatmateCount = 2,
  cookShare = 2000,
  maidShare = 1200,
  wifiShare = 500,
  electricityShare = 800,
}: CostBreakdownInput) {
  return useMemo(() => {
    const totalAdditional = cookShare + maidShare + wifiShare + electricityShare;
    const totalMonthly = baseRent + totalAdditional;
    const brokerageSaved = 18000;

    return {
      baseRent,
      flatmateCount,
      cookShare,
      maidShare,
      wifiShare,
      electricityShare,
      totalAdditional,
      totalMonthly,
      brokerageSaved,
    };
  }, [baseRent, flatmateCount, cookShare, maidShare, wifiShare, electricityShare]);
}

