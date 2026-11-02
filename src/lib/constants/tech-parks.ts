export interface TechPark {
  id: string;
  name: string;
  area: string;
  slug: string;
  companies: string[];
  metroStation: string;
  avgRent: string;
  activeListingsCount: number;
  coords: {
    lat: number;
    lng: number;
  };
}

export const TECH_PARKS: TechPark[] = [
  {
    id: "itpl-whitefield",
    name: "ITPL & EPIP Zone",
    area: "Whitefield, Bengaluru",
    slug: "itpl-whitefield",
    companies: ["Capgemini", "TCS", "Amazon", "Mercedes-Benz", "Societe Generale"],
    metroStation: "ITPL Metro Station (Purple Line)",
    avgRent: "₹11,500 - ₹16,000",
    activeListingsCount: 142,
    coords: {
      lat: 12.9863,
      lng: 77.7377,
    },
  },
  {
    id: "manyata-hebbal",
    name: "Manyata Embassy Business Park",
    area: "Hebbal / Nagawara, Bengaluru",
    slug: "manyata-hebbal",
    companies: ["IBM", "Cognizant", "Nokia", "Philips", "Target", "L&T"],
    metroStation: "Nagawara Metro Station (Upcoming / Blue Line)",
    avgRent: "₹10,000 - ₹15,000",
    activeListingsCount: 98,
    coords: {
      lat: 13.0489,
      lng: 77.62,
    },
  },
  {
    id: "ecity-phase1",
    name: "Electronic City Phase 1 & 2",
    area: "Electronic City, Bengaluru",
    slug: "electronic-city",
    companies: ["Infosys", "Wipro", "HCLTech", "Siemens", "Tech Mahindra"],
    metroStation: "Electronic City Metro Station (Yellow Line)",
    avgRent: "₹8,500 - ₹13,000",
    activeListingsCount: 86,
    coords: {
      lat: 12.8452,
      lng: 77.6602,
    },
  },
  {
    id: "orr-bellandur",
    name: "Outer Ring Road (ORR) Tech Corridor",
    area: "Bellandur / Marathahalli, Bengaluru",
    slug: "orr-bellandur",
    companies: ["Flipkart", "Goldman Sachs", "Cisco", "JPMorgan", "Oracle", "Wells Fargo"],
    metroStation: "Kadubeesanahalli Metro (ORR Line)",
    avgRent: "₹13,000 - ₹19,000",
    activeListingsCount: 175,
    coords: {
      lat: 12.926,
      lng: 77.6762,
    },
  },
  {
    id: "bagmane-cvraman",
    name: "Bagmane Tech Park",
    area: "CV Raman Nagar / Indiranagar, Bengaluru",
    slug: "bagmane-tech-park",
    companies: ["Google", "Boeing", "Dell", "Motorola", "Cognizant"],
    metroStation: "Baiyappanahalli Metro Station",
    avgRent: "₹12,500 - ₹18,000",
    activeListingsCount: 64,
    coords: {
      lat: 12.9818,
      lng: 77.6616,
    },
  },
  {
    id: "koramangala-startup",
    name: "Koramangala & HSR Hub",
    area: "Koramangala, Bengaluru",
    slug: "koramangala-hsr",
    companies: ["Swiggy", "Khatabook", "Razorpay", "Startups & VCs"],
    metroStation: "Sony World / HSR Layout",
    avgRent: "₹14,000 - ₹22,000",
    activeListingsCount: 110,
    coords: {
      lat: 12.9121,
      lng: 77.6446,
    },
  },
];
