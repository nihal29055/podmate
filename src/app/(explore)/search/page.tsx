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
    <div className="min-h-screen bg-moon flex flex-col justify-between">
      <Navbar
        onOpenPostListing={() => setIsPostListingOpen(true)}
        onOpenVerify={() => setIsVerifyOpen(true)}
        onOpenInbox={() => setIsInboxOpen(true)}
      />

      <main className="flex-1">
        {/* Search Header Strip */}
        <div className="bg-white border-b border-slate-200/80 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Search Flatmates &amp; Rooms in Bengaluru
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                0% Brokerage. Direct peer-to-peer verification.
              </p>
            </div>

            {/* Filter Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleFilter()}
                  placeholder="Search by company, society, or keyword..."
                  className="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-moon-pure font-medium focus:ring-2 focus:ring-mercury-500"
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>

              <select
                value={selectedPark}
                onChange={(e) => setSelectedPark(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white font-medium focus:ring-2 focus:ring-mercury-500"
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
                className="py-2.5 px-6 rounded-xl bg-gradient-to-r from-mercury-600 to-mercury-500 text-white font-bold text-xs shadow-md shadow-mercury-500/20 hover:opacity-95 transition-all flex items-center justify-center gap-1.5"
              >
                <Search className="w-4 h-4" />
                <span>Search Listings ({listings.length})</span>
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
