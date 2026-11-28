import { NextResponse } from "next/server";
import { TECH_PARKS } from "@/lib/constants/tech-parks";
import { ListingsRepository } from "@/lib/db/listings-repository";

const companyCohortsData = [
  {
    company: "Capgemini",
    hub: "ITPL & EPIP Zone, Whitefield",
    activeMembers: 1240,
    activeRooms: 34,
    avgRent: "₹12,000/mo",
    tagline: "Largest verified tech cohort in Whitefield with campus shuttles",
    color: "from-blue-600 to-sky-600",
    topSocieties: ["Prestige Shantiniketan", "Divyasree Republic", "Brigade Cosmopolis"],
  },
  {
    company: "Amazon & AWS",
    hub: "Bagmane Constellation & ITPL",
    activeMembers: 980,
    activeRooms: 28,
    avgRent: "₹14,000/mo",
    tagline: "High density of software engineers with hybrid WFH schedules",
    color: "from-amber-600 to-orange-500",
    topSocieties: ["Total Environment", "Godrej United", "Brigade Woods"],
  },
  {
    company: "TCS (Tata Consultancy Services)",
    hub: "Vydehi & EPIP Zone, Whitefield",
    activeMembers: 1450,
    activeRooms: 42,
    avgRent: "₹11,000/mo",
    tagline: "Close proximity to TCS Think Campus & Purple Line Metro",
    color: "from-cyan-700 to-teal-600",
    topSocieties: ["Sobha Rose", "Sumadhura Silver Ripples", "Prestige Boulevard"],
  },
  {
    company: "Infosys",
    hub: "Electronic City Phase 1",
    activeMembers: 890,
    activeRooms: 26,
    avgRent: "₹9,500/mo",
    tagline: "Vibrant community right next to Infosys Gate 1 & Yellow Line",
    color: "from-indigo-600 to-blue-500",
    topSocieties: ["Ajmera Infinity", "Concorde Cuppertino", "Shriram Summit"],
  },
  {
    company: "Google & Microsoft",
    hub: "Outer Ring Road (Bellandur) & Bagmane",
    activeMembers: 640,
    activeRooms: 19,
    avgRent: "₹16,500/mo",
    tagline: "Product designers, SDEs, and researchers with flexible hours",
    color: "from-emerald-600 to-teal-500",
    topSocieties: ["Adarsh Palm Retreat", "Prestige Tech Vista", "SJR Parkway"],
  },
];

export async function GET() {
  const allListings = await ListingsRepository.getAll();

  // Dynamically calculate room counts from real active listings
  const cohortsWithLiveCounts = companyCohortsData.map((cohort) => {
    const liveMatchCount = allListings.filter((l) =>
      l.company.toLowerCase().includes(cohort.company.toLowerCase().split(" ")[0])
    ).length;

    return {
      ...cohort,
      activeRooms: liveMatchCount > 0 ? liveMatchCount : cohort.activeRooms,
    };
  });

  return NextResponse.json({
    success: true,
    cohorts: cohortsWithLiveCounts,
    techParks: TECH_PARKS,
  });
}
