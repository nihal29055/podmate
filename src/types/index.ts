export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  phone?: string;
  role: string;
  company?: string;
  college?: string;
  workEmailVerified: boolean;
  linkedinVerified: boolean;
  studentVerified: boolean;
  gender: "male" | "female" | "non-binary" | "other";
  diet: "veg" | "non-veg" | "vegan" | "any";
  smoking: "non-smoker" | "balcony-only" | "smoker";
  sleepHabit: "early-bird" | "night-owl" | "flexible";
  targetTechPark: string;
  targetBudget: number;
  bio: string;
  onboarded: boolean;
}

export interface Listing {
  id: string;
  title: string;
  rent: number | string;
  deposit: number | string;
  location: string;
  society: string;
  citySlug: string;
  techParkSlug: string;
  roomType: "private" | "shared" | "entire-flat" | string;
  amenities: string[];
  preferences: string[];
  roomImage: string;
  images: string[];
  flatmateId: string;
  flatmateName: string;
  flatmateAvatar: string;
  flatmateRole: string;
  company: string;
  verified: boolean;
  matchScore: number;
  description: string;
  commute?: string;
  isBoosted?: boolean;
  createdAt: string;
}

export interface ConnectionRequest {
  id: string;
  listingId: string;
  listingTitle: string;
  society: string;
  senderId: string;
  senderName: string;
  senderCompany: string;
  senderAvatar: string;
  senderRole: string;
  message: string;
  status: "pending" | "accepted" | "declined";
  whatsappNumber?: string;
  createdAt: string;
}

export interface TechParkCohort {
  id: string;
  name: string;
  area: string;
  slug: string;
  companies: string[];
  membersCount: number;
  activeRoomsCount: number;
  avgRent: string;
}

export interface BrokerReport {
  id: string;
  targetUserId: string;
  targetUserName: string;
  reason: string;
  details: string;
  reportedAt: string;
  status: "investigating" | "banned";
}

