"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MainFeedSection from "@/components/website/MainFeedSection";
import RoomDetailModal, { ListingItem } from "@/components/website/RoomDetailModal";
import InboxChatDrawer from "@/components/website/InboxChatDrawer";
import VerifyIdentityModal from "@/components/website/VerifyIdentityModal";
import PostListingModal from "@/components/website/PostListingModal";
import { initialMockListings } from "@/lib/db/mock-store";
import { Search, MapPin, SlidersHorizontal, Sparkles } from "lucide-react";
import { TECH_PARKS } from "@/lib/constants/tech-parks";

export default function SearchPage() {
  const [listings, setListings] = useState<ListingItem[]>(initialMockListings);
  const [selectedListing, setSelectedListing] = useState<ListingItem | null>(null);
  const [isInboxOpen, setIsInboxOpen] = useState(false);
  const [activeChatListing, setActiveChatListing] = useState<ListingItem | null>(null);
  const [isVerifyOpen, setIsVerifyOpen] = useState(false);
  const [isPostListingOpen, setIsPostListingOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPark, setSelectedPark] = useState("all");

  const handleFilter = async () => {
    try {
      const params = new URLSearchParams();
      if (searchQuery.trim()) params.set("q", searchQuery.trim());
      if (selectedPark !== "all") params.set("techPark", selectedPark);

      const res = await fetch(`/api/listings?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setListings(data.listings);
        return;
      }
    } catch (err) {
      console.warn("Dynamic search fallback:", err);
    }

    let results = [...initialMockListings];
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      results = results.filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.location.toLowerCase().includes(q) ||
          l.company.toLowerCase().includes(q)
      );
    }
    if (selectedPark !== "all") {
      results = results.filter((l) => l.techParkSlug === selectedPark || l.location.toLowerCase().includes(selectedPark.toLowerCase()));
    }
    setListings(results);
  };

  useEffect(() => {
    handleFilter();
  }, [selectedPark]);

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 flex flex-col justify-between">
      <Navbar
        onOpenPostListing={() => setIsPostListingOpen(true)}
        onOpenVerify={() => setIsVerifyOpen(true)}
        onOpenInbox={() => setIsInboxOpen(true)}
      />

      <main className="flex-1">
        {/* Search Header Strip */}
        <div className="bg-[#09090B] bg-dot-grid bg-radial-spotlight border-b border-white/[0.08] py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono tracking-[0.08em] uppercase font-semibold text-[#F59E0B] bg-[#F59E0B]/10 px-3 py-1 rounded-full mb-2.5 border border-[#F59E0B]/25">
                <Sparkles className="w-3 h-3" />
                <span>DIRECTORY SEARCH</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
                Search Flatmates &amp; Rooms in{" "}
                <span className="text-gradient-amber">Bengaluru</span>
              </h1>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1 font-sans">
                0% Brokerage. Direct peer-to-peer corporate &amp; student verification.
              </p>
            </div>

            {/* Filter Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#121216] p-2.5 rounded-2xl border border-white/[0.08]">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleFilter()}
                  placeholder="Search by company, society, or keyword..."
                  className="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl border border-white/[0.08] bg-[#18181D] text-zinc-200 placeholder:text-zinc-500 font-medium focus:outline-none focus:border-[#F59E0B]/50"
                />
                <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>

              <select
                value={selectedPark}
                onChange={(e) => setSelectedPark(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-white/[0.08] bg-[#18181D] text-zinc-200 font-mono focus:outline-none focus:border-[#F59E0B]/50"
              >
                <option value="all">All Tech Parks in Bengaluru</option>
                {TECH_PARKS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.area})
                  </option>
                ))}
              </select>

              <button
                onClick={handleFilter}
                className="py-2.5 px-6 rounded-xl btn-gradient-amber text-zinc-950 font-bold text-xs uppercase tracking-wider font-mono transition-all flex items-center justify-center gap-1.5"
              >
                <Search className="w-4 h-4" />
                <span>SEARCH PODS ({listings.length})</span>
              </button>
            </div>
          </div>
        </div>

        {/* Listings Feed */}
        <MainFeedSection
          listings={listings}
          onSelectListing={(l) => setSelectedListing(l)}
          onMessageFlatmate={(l) => {
            setActiveChatListing(l);
            setIsInboxOpen(true);
          }}
          onOpenVerify={() => setIsVerifyOpen(true)}
        />
      </main>

      <Footer />

      {/* Modals */}
      <RoomDetailModal
        listing={selectedListing}
        onClose={() => setSelectedListing(null)}
        onMessage={(l) => {
          setSelectedListing(null);
          setActiveChatListing(l);
          setIsInboxOpen(true);
        }}
      />

      <InboxChatDrawer
        isOpen={isInboxOpen}
        onClose={() => setIsInboxOpen(false)}
        initialListing={activeChatListing}
      />

      <VerifyIdentityModal
        isOpen={isVerifyOpen}
        onClose={() => setIsVerifyOpen(false)}
      />

      <PostListingModal
        isOpen={isPostListingOpen}
        onClose={() => setIsPostListingOpen(false)}
        onListingCreated={(newListing) => {
          setListings((prev) => [newListing, ...prev]);
        }}
      />
    </div>
  );
}
