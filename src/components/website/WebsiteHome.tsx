"use client";

import React, { useState } from "react";
import Navbar from "../layout/Navbar";
import Footer from "../layout/Footer";
import HeroSection from "./HeroSection";
import MainFeedSection from "./MainFeedSection";
import RoomDetailModal, { ListingItem } from "./RoomDetailModal";
import PostListingModal from "./PostListingModal";
import VerifyIdentityModal from "./VerifyIdentityModal";
import InboxChatDrawer from "./InboxChatDrawer";
import {
  ShieldCheck,
  Lock,
  Sparkles,
  Users,
  Building2,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export default function WebsiteHome() {
  const initialListings: ListingItem[] = [
    {
      id: "1",
      title: "Private Master Bedroom in 3BHK Luxury Highrise",
      rent: "₹12,000/mo",
      deposit: "₹25,000",
      location: "Whitefield, Bengaluru",
      society: "Prestige Shantiniketan",
      commute: "5 mins walk to ITPL & EPIP Zone",
      amenities: ["Wi-Fi", "AC", "Gym", "Kitchen"],
      preferences: ["Non-smoker", "Vegetarian preferred", "Early bird"],
      roomImage:
        "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80",
      flatmateAvatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      flatmateName: "Priya Sharma",
      flatmateRole: "Senior Software Engineer",
      company: "Capgemini",
      verified: true,
      matchScore: 96,
      description:
        "Fully furnished master bedroom with attached washroom in Prestige Shantiniketan. Flat has high-speed 300Mbps Wi-Fi, daily maid for cleaning, washing machine, and full kitchen setup. Looking for a friendly IT professional.",
    },
    {
      id: "2",
      title: "Spacious Balcony Room in Gated Techie Society",
      rent: "₹14,500/mo",
      deposit: "₹30,000",
      location: "ITPL Main Rd, Whitefield",
      society: "Divyasree Republic of Whitefield",
      commute: "10 mins to Amazon & TCS offices",
      amenities: ["Wi-Fi", "AC", "Gym", "Kitchen"],
      preferences: ["Tech Professional", "Pet friendly"],
      roomImage:
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
      flatmateAvatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      flatmateName: "Amit Kumar",
      flatmateRole: "Lead SDE",
      company: "Amazon",
      verified: true,
      matchScore: 94,
      description:
        "Large sunny bedroom with private attached balcony facing the pool. Swimming pool, gym, badminton court access included. 0% brokerage, dealing directly with flatmates.",
    },
    {
      id: "3",
      title: "Furnished Single Room near Metro & Tech Parks",
      rent: "₹11,500/mo",
      deposit: "₹22,000",
      location: "Kadugodi, Whitefield",
      society: "Brigade Woods",
      commute: "3 mins to Kadugodi Metro Station",
      amenities: ["Wi-Fi", "AC", "Kitchen"],
      preferences: ["Female Only", "Quiet vibes", "Non-smoker"],
      roomImage:
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
      flatmateAvatar:
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80",
      flatmateName: "Sneha Patel",
      flatmateRole: "Data Analyst",
      company: "Infosys",
      verified: true,
      matchScore: 92,
      description:
        "Cozy private room in a clean, aesthetic 3BHK flat. All flatmates are verified working women in tech. Gated society with 24/7 power backup and security.",
    },
    {
      id: "4",
      title: "Premium Room with Attached Bath & Work Desk",
      rent: "₹15,000/mo",
      deposit: "₹35,000",
      location: "EPIP Zone, Whitefield",
      society: "Brigade Cosmopolis",
      commute: "Walking distance to Capgemini Campus",
      amenities: ["Wi-Fi", "AC", "Gym", "Kitchen"],
      preferences: ["IT Professional", "Non-smoker"],
      roomImage:
        "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=80",
      flatmateAvatar:
        "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80",
      flatmateName: "Rohit Verma",
      flatmateRole: "Consultant",
      company: "TCS",
      verified: true,
      matchScore: 91,
      description:
        "Executive master room with ergonomic work-from-home desk, dual monitor stand setup, inverter backup, and reserved parking. Clean and chill environment.",
    },
    {
      id: "5",
      title: "Sunlit AC Room with Modular Kitchen & Gym",
      rent: "₹13,000/mo",
      deposit: "₹28,000",
      location: "Hoodi Main Rd, Whitefield",
      society: "Godrej United",
      commute: "12 mins to Manyata & ORR shuttles",
      amenities: ["Wi-Fi", "AC", "Gym", "Kitchen"],
      preferences: ["Vegetarian preferred", "Clean & tidy"],
      roomImage:
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
      flatmateAvatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
      flatmateName: "Ananya Iyer",
      flatmateRole: "Product Designer",
      company: "Google",
      verified: true,
      matchScore: 97,
      description:
        "Bright, airy bedroom in Godrej United. High floor with panoramic views of the city. Kitchen equipped with microwave, air fryer, water purifier, and chimney.",
    },
    {
      id: "6",
      title: "Budget Room in Chill Techie Flat",
      rent: "₹10,500/mo",
      deposit: "₹20,000",
      location: "Varthur Rd, Whitefield",
      society: "Sobha Rose",
      commute: "Near Varthur Police Station & IT Hub",
      amenities: ["Wi-Fi", "Kitchen", "Gym"],
      preferences: ["Any / Open", "Friendly vibe"],
      roomImage:
        "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80",
      flatmateAvatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      flatmateName: "Vikram Rao",
      flatmateRole: "DevOps Engineer",
      company: "Microsoft",
      verified: true,
      matchScore: 89,
      description:
        "Affordable private room with attached bathroom in Sobha Rose. Looking for a chill flatmate who loves weekend gaming, good food, and clean habits.",
    },
  ];

  const [listings, setListings] = useState<ListingItem[]>(initialListings);
  const [selectedListing, setSelectedListing] = useState<ListingItem | null>(null);
  const [isPostListingOpen, setIsPostListingOpen] = useState(false);
  const [isVerifyOpen, setIsVerifyOpen] = useState(false);
  const [isInboxOpen, setIsInboxOpen] = useState(false);
  const [activeChatListing, setActiveChatListing] = useState<ListingItem | null>(null);

  const handleSelectListing = (listing: ListingItem) => {
    setSelectedListing(listing);
  };

  const handleMessageFlatmate = (listing: ListingItem) => {
    setActiveChatListing(listing);
    setSelectedListing(null);
    setIsInboxOpen(true);
  };

  const handleSearch = (keyword: string, city: string, budget: string) => {
    let filtered = [...initialListings];
    if (keyword.trim()) {
      const q = keyword.toLowerCase();
      filtered = filtered.filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.company.toLowerCase().includes(q) ||
          l.location.toLowerCase().includes(q)
      );
    }
    setListings(filtered);
    // Smooth scroll to feed
    document.getElementById("feed")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleListingCreated = (newListing: ListingItem) => {
    setListings((prev) => [newListing, ...prev]);
    // Smooth scroll to feed
    document.getElementById("feed")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between">
      {/* Global Desktop & Mobile Navigation Header */}
      <Navbar
        onOpenPostListing={() => setIsPostListingOpen(true)}
        onOpenVerify={() => setIsVerifyOpen(true)}
        onOpenInbox={() => {
          setActiveChatListing(null);
          setIsInboxOpen(true);
        }}
        unreadMessagesCount={2}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* Hero Section with Search Console */}
        <HeroSection
          onSearch={handleSearch}
          onOpenVerify={() => setIsVerifyOpen(true)}
          onOpenPostListing={() => setIsPostListingOpen(true)}
        />

        {/* Anti-Broker & Corporate Trust Guarantee Banner */}
        <section className="py-8 bg-white border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 rounded-3xl bg-teal-50/70 border border-teal-100 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-teal-600 text-white flex items-center justify-center flex-shrink-0 shadow-xs">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm text-slate-900">
                    LinkedIn &amp; Corporate Badges
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Every member verifies their work email or college ID. Know
                    who you&apos;re living with before you say yes.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-3xl bg-amber-50/70 border border-amber-100 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center flex-shrink-0 shadow-xs">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm text-slate-900">
                    Strict Zero Brokerage Policy
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Brokers, property agents, and scammers are automatically
                    blocked. 100% free direct peer-to-peer flatmate matching.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-3xl bg-sky-50/70 border border-sky-100 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-sky-600 text-white flex items-center justify-center flex-shrink-0 shadow-xs">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm text-slate-900">
                    94%+ Compatibility Matching
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Filter flatmates by office commute, sleep schedule, smoking
                    habits, and food preferences for peaceful living.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Feed Section with Listings and Filter Tabs */}
        <MainFeedSection
          listings={listings}
          onSelectListing={handleSelectListing}
          onMessageFlatmate={handleMessageFlatmate}
          onOpenVerify={() => setIsVerifyOpen(true)}
        />
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Modals & Drawers */}
      <RoomDetailModal
        listing={selectedListing}
        onClose={() => setSelectedListing(null)}
        onMessage={handleMessageFlatmate}
      />

      <PostListingModal
        isOpen={isPostListingOpen}
        onClose={() => setIsPostListingOpen(false)}
        onListingCreated={handleListingCreated}
      />

      <VerifyIdentityModal
        isOpen={isVerifyOpen}
        onClose={() => setIsVerifyOpen(false)}
        onVerified={(name, company) => {
          // feedback
        }}
      />

      <InboxChatDrawer
        isOpen={isInboxOpen}
        onClose={() => setIsInboxOpen(false)}
        initialListing={activeChatListing}
      />
    </div>
  );
}

