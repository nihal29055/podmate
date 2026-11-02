import { Listing, ConnectionRequest, UserProfile, TechParkCohort } from "@/types";

export const initialMockListings: Listing[] = [
  {
    id: "1",
    title: "Private Master Bedroom in 3BHK Luxury Highrise",
    rent: 12000,
    deposit: 25000,
    location: "Whitefield, Bengaluru",
    society: "Prestige Shantiniketan",
    citySlug: "bengaluru",
    techParkSlug: "itpl-whitefield",
    roomType: "private",
    amenities: ["Wi-Fi", "AC", "Gym", "Modular Kitchen", "Power Backup"],
    preferences: ["Non-smoker", "Vegetarian preferred", "Early bird"],
    roomImage:
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
    ],
    flatmateId: "user-1",
    flatmateName: "Priya Sharma",
    flatmateAvatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    flatmateRole: "Senior Software Engineer",
    company: "Capgemini",
    verified: true,
    matchScore: 96,
    isBoosted: true,
    description:
      "Fully furnished master bedroom with attached washroom in Prestige Shantiniketan. Flat has high-speed 300Mbps Wi-Fi, daily maid for cleaning, washing machine, and full kitchen setup. 5 mins walk to ITPL.",
    createdAt: "2026-11-01T10:00:00Z",
  },
  {
    id: "2",
    title: "Spacious Balcony Room in Gated Techie Society",
    rent: 14500,
    deposit: 30000,
    location: "ITPL Main Rd, Whitefield",
    society: "Divyasree Republic of Whitefield",
    citySlug: "bengaluru",
    techParkSlug: "itpl-whitefield",
    roomType: "private",
    amenities: ["Wi-Fi", "AC", "Gym", "Modular Kitchen", "Swimming Pool"],
    preferences: ["Tech Professional", "Pet friendly"],
    roomImage:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
    ],
    flatmateId: "user-2",
    flatmateName: "Amit Kumar",
    flatmateAvatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    flatmateRole: "Lead SDE",
    company: "Amazon",
    verified: true,
    matchScore: 94,
    isBoosted: true,
    description:
      "Large sunny bedroom with private attached balcony facing the pool. Swimming pool, gym, badminton court access included. 0% brokerage, dealing directly with flatmates.",
    createdAt: "2026-11-01T11:30:00Z",
  },
  {
    id: "3",
    title: "Furnished Single Room near Metro & Tech Parks",
    rent: 11500,
    deposit: 22000,
    location: "Kadugodi, Whitefield",
    society: "Brigade Woods",
    citySlug: "bengaluru",
    techParkSlug: "itpl-whitefield",
    roomType: "private",
    amenities: ["Wi-Fi", "AC", "Modular Kitchen"],
    preferences: ["Female Only", "Quiet vibes", "Non-smoker"],
    roomImage:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
    ],
    flatmateId: "user-3",
    flatmateName: "Sneha Patel",
    flatmateAvatar:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80",
    flatmateRole: "Data Analyst",
    company: "Infosys",
    verified: true,
    matchScore: 92,
    description:
      "Cozy private room in a clean, aesthetic 3BHK flat. All flatmates are verified working women in tech. Gated society with 24/7 power backup and security.",
    createdAt: "2026-10-30T09:00:00Z",
  },
  {
    id: "4",
    title: "Premium Room with Attached Bath & Work Desk",
    rent: 15000,
    deposit: 35000,
    location: "EPIP Zone, Whitefield",
    society: "Brigade Cosmopolis",
    citySlug: "bengaluru",
    techParkSlug: "itpl-whitefield",
    roomType: "private",
    amenities: ["Wi-Fi", "AC", "Gym", "Modular Kitchen", "Work Desk"],
    preferences: ["IT Professional", "Non-smoker"],
    roomImage:
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=80",
    ],
    flatmateId: "user-4",
    flatmateName: "Rohit Verma",
    flatmateAvatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    flatmateRole: "Consultant",
    company: "TCS",
    verified: true,
    matchScore: 91,
    description:
      "Executive master room with ergonomic work-from-home desk, dual monitor stand setup, inverter backup, and reserved parking. Clean and chill environment.",
    createdAt: "2026-10-29T14:20:00Z",
  },
  {
    id: "5",
    title: "Sunlit AC Room with Modular Kitchen & Gym",
    rent: 13000,
    deposit: 28000,
    location: "Hoodi Main Rd, Whitefield",
    society: "Godrej United",
    citySlug: "bengaluru",
    techParkSlug: "itpl-whitefield",
    roomType: "private",
    amenities: ["Wi-Fi", "AC", "Gym", "Modular Kitchen"],
    preferences: ["Vegetarian preferred", "Clean & tidy"],
    roomImage:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    ],
    flatmateId: "user-5",
    flatmateName: "Ananya Iyer",
    flatmateAvatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    flatmateRole: "Product Designer",
    company: "Google",
    verified: true,
    matchScore: 97,
    isBoosted: true,
    description:
      "Bright, airy bedroom in Godrej United. High floor with panoramic views of the city. Kitchen equipped with microwave, air fryer, water purifier, and chimney.",
    createdAt: "2026-10-28T18:00:00Z",
  },
];

export const initialMockRequests: ConnectionRequest[] = [
  {
    id: "req-1",
    listingId: "1",
    listingTitle: "Private Master Bedroom in 3BHK Luxury Highrise",
    society: "Prestige Shantiniketan",
    senderId: "user-2",
    senderName: "Amit Kumar",
    senderCompany: "Amazon",
    senderAvatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    senderRole: "Lead SDE",
    message:
      "Hello! Saw your listing for Whitefield, looking for a roommate who works in ITPL / Tech Park! Would love to connect and view the flat this Saturday.",
    status: "pending",
    whatsappNumber: "+91 98765 43210",
    createdAt: "2026-11-02T09:15:00Z",
  },
  {
    id: "req-2",
    listingId: "1",
    listingTitle: "Private Master Bedroom in 3BHK Luxury Highrise",
    society: "Prestige Shantiniketan",
    senderId: "user-4",
    senderName: "Rohit Verma",
    senderCompany: "TCS",
    senderAvatar:
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80",
    senderRole: "Consultant",
    message:
      "Hi Priya, I work in EPIP Zone and am non-smoker vegetarian. Can we discuss rent split and move-in date?",
    status: "accepted",
    whatsappNumber: "+91 91234 56789",
    createdAt: "2026-11-01T14:30:00Z",
  },
];

export const currentUserMock: UserProfile = {
  id: "user-current",
  name: "Rahul Verma",
  email: "rahul.verma@capgemini.com",
  avatar:
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
  phone: "+91 99887 76655",
  role: "Senior Lead Consultant",
  company: "Capgemini",
  workEmailVerified: true,
  linkedinVerified: true,
  studentVerified: false,
  gender: "male",
  diet: "veg",
  smoking: "non-smoker",
  sleepHabit: "early-bird",
  targetTechPark: "itpl-whitefield",
  targetBudget: 14000,
  bio: "Senior Consultant at Capgemini Whitefield. Love clean spaces, morning coffee, and peaceful weekends.",
  onboarded: true,
};

