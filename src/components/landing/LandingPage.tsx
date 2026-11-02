"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "../layout/Navbar";
import Footer from "../layout/Footer";
import HeroSection from "../website/HeroSection";
import MainFeedSection from "../website/MainFeedSection";
import RoomDetailModal, { ListingItem } from "../website/RoomDetailModal";
import PostListingModal from "../website/PostListingModal";
import VerifyIdentityModal from "../website/VerifyIdentityModal";
import InboxChatDrawer from "../website/InboxChatDrawer";
import CostBreakdownWidget from "../listings/CostBreakdownWidget";
import ReportBrokerModal from "../trust/ReportBrokerModal";
import ConnectRequestModal from "../requests/ConnectRequestModal";
import InteractiveMap from "../map/InteractiveMap";
import { TECH_PARKS } from "@/lib/constants/tech-parks";
import {
  ShieldCheck,
  Lock,
  Sparkles,
  Users,
  Building2,
  CheckCircle2,
  ArrowRight,
  MapPin,
  Car,
  Heart,
  MessageSquare,
  Zap,
  Star,
  Quote,
} from "lucide-react";

export default function LandingPage() {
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
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [isConnectOpen, setIsConnectOpen] = useState(false);
  const [connectListing, setConnectListing] = useState<ListingItem | null>(null);

  const handleSelectListing = (listing: ListingItem) => {
    setSelectedListing(listing);
  };

  const handleMessageFlatmate = (listing: ListingItem) => {
    setConnectListing(listing);
    setIsConnectOpen(true);
  };

  const handleConnectSuccess = () => {
    setIsConnectOpen(false);
    setActiveChatListing(connectListing);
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
    document.getElementById("feed")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleListingCreated = (newListing: ListingItem) => {
    setListings((prev) => [newListing, ...prev]);
    document.getElementById("feed")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between">
      {/* 1. Global Navigation Bar */}
      <Navbar
        onOpenPostListing={() => setIsPostListingOpen(true)}
        onOpenVerify={() => setIsVerifyOpen(true)}
        onOpenInbox={() => {
          setActiveChatListing(null);
          setIsInboxOpen(true);
        }}
        unreadMessagesCount={2}
      />

      <main className="flex-1">
        {/* 2. Hero Section with Quick Search */}
        <HeroSection
          onSearch={handleSearch}
          onOpenVerify={() => setIsVerifyOpen(true)}
          onOpenPostListing={() => setIsPostListingOpen(true)}
        />

        {/* 3. The 3-Step Proper Flow Section (Inspired by App Screens) */}
        <section className="py-16 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs uppercase font-extrabold tracking-wider text-teal-700 bg-teal-50 border border-teal-200 px-3 py-1 rounded-full">
                How PodMate Works
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-3">
                Find Your Ideal Roommate in 3 Easy Steps
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Zero brokers. Zero spam. Directly matching verified professionals.
              </p>
            </div>

            {/* 3 Process Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              {/* Card 1 */}
              <div className="p-6 rounded-3xl bg-slate-50/80 border border-slate-200/80 hover:border-teal-300 hover:shadow-lg transition-all relative flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-sky-500 text-white flex items-center justify-center font-black text-lg mb-4 shadow-sm shadow-sky-500/30">
                    1
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 mb-2">
                    Verify Your Identity
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    Link your LinkedIn, Corporate Work Email, or Student ID.
                    Unlock official verified badges like <b>Capgemini ✓</b> or <b>Amazon ✓</b>.
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-200/60 flex items-center text-xs font-bold text-sky-700 group-hover:translate-x-1 transition-transform">
                  <span onClick={() => setIsVerifyOpen(true)} className="cursor-pointer">
                    Verify in 60 seconds →
                  </span>
                </div>
              </div>

              {/* Card 2 */}
              <div className="p-6 rounded-3xl bg-slate-50/80 border border-slate-200/80 hover:border-teal-300 hover:shadow-lg transition-all relative flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-teal-600 text-white flex items-center justify-center font-black text-lg mb-4 shadow-sm shadow-teal-500/30">
                    2
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 mb-2">
                    Match on Lifestyle &amp; Commute
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    Filter by tech park proximity (ITPL, Manyata, ORR), sleep
                    schedules, non-smoker rules, and dietary preferences with our
                    94%+ Compatibility Score.
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-200/60 flex items-center text-xs font-bold text-teal-700">
                  <span>94%+ Compatibility Algorithm</span>
                </div>
              </div>

              {/* Card 3 */}
              <div className="p-6 rounded-3xl bg-slate-50/80 border border-slate-200/80 hover:border-teal-300 hover:shadow-lg transition-all relative flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-black text-lg mb-4 shadow-sm shadow-emerald-500/30">
                    3
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 mb-2">
                    Direct Chat &amp; Move In
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    No middlemen or commission. Send direct connect requests,
                    chat with verified roommates, view the flat, and move in
                    hassle-free.
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-200/60 flex items-center text-xs font-bold text-emerald-700">
                  <span>100% Free For Flatmates</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Bengaluru Tech Hubs Explorer */}
        <section className="py-12 bg-slate-50 border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs uppercase font-extrabold tracking-wider text-teal-700 bg-teal-100/70 px-3 py-1 rounded-full">
                  Tech Park Hubs
                </span>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight mt-2">
                  Find Flatmates by Office Location
                </h2>
              </div>
              <p className="text-xs text-slate-500 max-w-sm">
                Cut your Bengaluru commute time. Live within 10 minutes of your
                office.
              </p>
            </div>

            {/* Interactive Corridor Map */}
            <InteractiveMap onSelectPark={(slug) => handleSearch("", slug, "")} />

            {/* Tech Park Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {TECH_PARKS.map((park) => (
                <div
                  key={park.id}
                  className="p-5 rounded-2xl bg-white border border-slate-200/80 hover:border-teal-400 hover:shadow-md transition-all group flex flex-col justify-between"
                >
                  <div
                    onClick={() => handleSearch("", park.name, "")}
                    className="cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md">
                        {park.activeListingsCount} Active Listings
                      </span>
                      <span className="text-xs font-black text-slate-900">
                        {park.avgRent}
                      </span>
                    </div>

                    <h3 className="font-bold text-sm text-slate-900 group-hover:text-teal-700 transition-colors">
                      {park.name}
                    </h3>
                    <div className="text-xs text-slate-500 flex items-center gap-1 mt-1 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-teal-600 flex-shrink-0" />
                      <span>{park.area}</span>
                    </div>
                  </div>

                  <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {park.companies.slice(0, 2).map((comp, idx) => (
                        <span
                          key={idx}
                          className="text-[9px] font-semibold text-sky-800 bg-sky-50 px-1.5 py-0.5 rounded"
                        >
                          {comp}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/city/bengaluru/${park.slug}`}
                      className="text-xs font-bold text-teal-700 hover:text-teal-900 flex items-center gap-0.5"
                    >
                      <span>Explore</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Main Feed Section with Listings and Filter Tabs */}
        <MainFeedSection
          listings={listings}
          onSelectListing={handleSelectListing}
          onMessageFlatmate={handleMessageFlatmate}
          onOpenVerify={() => setIsVerifyOpen(true)}
        />

        {/* 6. Transparent Cost & Brokerage Savings Calculator */}
        <section className="py-14 bg-white border-b border-slate-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <CostBreakdownWidget baseRent={12000} />
          </div>
        </section>

        {/* 7. Safety, Trust & Zero-Broker Guarantee Section */}
        <section className="py-16 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-400 bg-teal-950/80 border border-teal-800 px-3 py-1 rounded-full">
                  Trust &amp; Safety First
                </span>
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                  Why 12,000+ Techies in Bengaluru Choose PodMate
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed font-normal">
                  Bengaluru flat-hunting shouldn&apos;t mean dealing with intrusive
                  brokers, hefty commission deposits, or unverified roommates.
                  PodMate creates a safe, corporate-verified sanctuary for
                  working professionals.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">
                        Official Work Email Verification
                      </h4>
                      <p className="text-xs text-slate-400">
                        Know your flatmate&apos;s verified employer (Capgemini,
                        Amazon, TCS, Google) before initiating conversation.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">
                        Female-Only Pods &amp; Privacy Shield
                      </h4>
                      <p className="text-xs text-slate-400">
                        Dedicated filters and private circles exclusively for
                        verified working women and college students.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">
                        Automated Broker Ban Enforcement
                      </h4>
                      <p className="text-xs text-slate-400">
                        Any profile demanding brokerage or advance viewing tokens
                        is permanently banned within 15 minutes.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex items-center gap-3">
                  <button
                    onClick={() => setIsVerifyOpen(true)}
                    className="px-6 py-3 rounded-full bg-gradient-to-r from-sky-500 to-teal-500 text-slate-950 font-bold text-xs shadow-lg hover:opacity-95 transition-all flex items-center gap-2"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Get Verified Today</span>
                  </button>

                  <button
                    onClick={() => setIsReportOpen(true)}
                    className="px-4 py-3 rounded-full border border-slate-700 text-slate-300 font-semibold text-xs hover:bg-slate-800 transition-colors"
                  >
                    Report Suspicious Account
                  </button>
                </div>
              </div>

              {/* Graphic / Trust Card */}
              <div className="bg-slate-800/80 border border-slate-700 rounded-3xl p-6 shadow-2xl space-y-4">
                <div className="flex items-center justify-between pb-4 border-b border-slate-700">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-sky-500/20 text-sky-400 flex items-center justify-center font-black">
                      PM
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">
                        PodMate Trust Score
                      </div>
                      <div className="text-[10px] text-emerald-400 font-semibold">
                        4.9/5 from 4,800+ Verified Matches
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center text-amber-400 text-xs">
                    <Star className="w-4 h-4 fill-amber-400" />
                    <Star className="w-4 h-4 fill-amber-400" />
                    <Star className="w-4 h-4 fill-amber-400" />
                    <Star className="w-4 h-4 fill-amber-400" />
                    <Star className="w-4 h-4 fill-amber-400" />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="p-3 rounded-2xl bg-slate-900/60 border border-slate-700/60 text-xs text-slate-300 flex items-start gap-2.5">
                    <Quote className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
                    <p className="leading-relaxed">
                      &quot;Moved from Delhi to Whitefield for my job at Capgemini. Found a 3BHK room in Prestige Shantiniketan with two other Capgemini engineers in just 2 days. Saved ₹25,000 on brokerage!&quot;
                      <span className="block mt-1 font-bold text-white">
                        — Rahul V., Capgemini Whitefield
                      </span>
                    </p>
                  </div>

                  <div className="p-3 rounded-2xl bg-slate-900/60 border border-slate-700/60 text-xs text-slate-300 flex items-start gap-2.5">
                    <Quote className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
                    <p className="leading-relaxed">
                      &quot;The female-only filter and LinkedIn verification gave me complete peace of mind. Both my flatmates work at Amazon ITPL and have the exact same sleep schedule as me.&quot;
                      <span className="block mt-1 font-bold text-white">
                        — Sneha P., Amazon AWS
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Final High-Converting Call to Action */}
        <section className="py-16 bg-gradient-to-r from-sky-600 via-teal-600 to-emerald-600 text-white text-center">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              Ready to Find Your Next Flatmate in Bengaluru?
            </h2>
            <p className="text-sm sm:text-base text-teal-100 max-w-xl mx-auto leading-relaxed">
              Join 12,000+ working professionals in Whitefield, Manyata, ORR,
              and Electronic City. Zero brokerage, 100% verified.
            </p>
            <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => setIsVerifyOpen(true)}
                className="px-8 py-3.5 rounded-full bg-white text-slate-900 font-extrabold text-sm shadow-xl hover:bg-slate-100 transition-all active:scale-95 flex items-center gap-2"
              >
                <ShieldCheck className="w-4 h-4 text-teal-600" />
                <span>Verify ID &amp; Get Started Free</span>
              </button>

              <button
                onClick={() => setIsPostListingOpen(true)}
                className="px-6 py-3.5 rounded-full bg-slate-900/30 backdrop-blur-sm border border-white/30 text-white font-bold text-sm hover:bg-slate-900/50 transition-all"
              >
                Post Your Room (Free)
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Interactive Modals */}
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
        onVerified={(name, company) => {}}
      />

      <InboxChatDrawer
        isOpen={isInboxOpen}
        onClose={() => setIsInboxOpen(false)}
        initialListing={activeChatListing}
      />

      <ReportBrokerModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
      />

      <ConnectRequestModal
        isOpen={isConnectOpen}
        onClose={() => setIsConnectOpen(false)}
        listing={connectListing}
        onSuccess={handleConnectSuccess}
      />
    </div>
  );
}

