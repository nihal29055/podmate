"use client";

import React, { useState } from "react";
import {
  Wifi,
  Wind,
  Dumbbell,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { ListingItem } from "./RoomDetailModal";
import ListingCard from "../listings/ListingCard";
import { Listing } from "@/types";

interface MainFeedSectionProps {
  listings: ListingItem[];
  onSelectListing: (listing: ListingItem) => void;
  onMessageFlatmate: (listing: ListingItem) => void;
  onOpenVerify: () => void;
}

export default function MainFeedSection({
  listings,
  onSelectListing,
  onMessageFlatmate,
  onOpenVerify,
}: MainFeedSectionProps) {
  const [activeTab, setActiveTab] = useState<"all" | "female" | "techies" | "budget">("all");
  const [savedIds, setSavedIds] = useState<string[]>(["1"]);
  const [selectedAmenity, setSelectedAmenity] = useState<string | null>(null);

  const handleToggleSave = (id: string, saved: boolean) => {
    setSavedIds((prev) =>
      saved ? (prev.includes(id) ? prev : [...prev, id]) : prev.filter((i) => i !== id)
    );
  };

  const filteredListings = listings.filter((item) => {
    if (activeTab === "female") {
      return item.preferences.some((p) => p.toLowerCase().includes("female"));
    }
    if (activeTab === "budget") {
      const num =
        typeof item.rent === "number"
          ? item.rent
          : parseInt(String(item.rent).replace(/[^0-9]/g, ""), 10);
      return num <= 13000;
    }
    if (activeTab === "techies") {
      return (
        item.company.includes("Capgemini") ||
        item.company.includes("Amazon") ||
        item.company.includes("TCS")
      );
    }
    if (selectedAmenity) {
      return item.amenities.includes(selectedAmenity);
    }
    return true;
  });

  return (
    <section id="feed" className="py-16 bg-[#09090B] min-h-screen border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header & Subtitle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono tracking-[0.08em] uppercase font-semibold text-[#F59E0B] bg-[#F59E0B]/10 px-3 py-1 rounded-full mb-3 border border-[#F59E0B]/25">
              <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>LIVE VERIFIED PODS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-display">
              Explore Available Rooms &amp; Pods
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1 font-sans">
              Direct connection with verified flatmates. Zero middleman or brokerage.
            </p>
          </div>

          {/* Quick Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar bg-[#121216] p-1.5 rounded-xl border border-white/[0.08]">
            <button
              onClick={() => {
                setActiveTab("all");
                setSelectedAmenity(null);
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono tracking-wider uppercase transition-all whitespace-nowrap ${
                activeTab === "all" && !selectedAmenity
                  ? "bg-[#F59E0B] text-zinc-950 font-bold shadow-sm"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              All ({listings.length})
            </button>
            <button
              onClick={() => {
                setActiveTab("techies");
                setSelectedAmenity(null);
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono tracking-wider uppercase transition-all whitespace-nowrap ${
                activeTab === "techies"
                  ? "bg-[#F59E0B] text-zinc-950 font-bold shadow-sm"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              Tech Cohorts
            </button>
            <button
              onClick={() => {
                setActiveTab("female");
                setSelectedAmenity(null);
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono tracking-wider uppercase transition-all whitespace-nowrap ${
                activeTab === "female"
                  ? "bg-[#F59E0B] text-zinc-950 font-bold shadow-sm"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              Female-Only
            </button>
            <button
              onClick={() => {
                setActiveTab("budget");
                setSelectedAmenity(null);
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono tracking-wider uppercase transition-all whitespace-nowrap ${
                activeTab === "budget"
                  ? "bg-[#F59E0B] text-zinc-950 font-bold shadow-sm"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              &lt; ₹13k
            </button>
          </div>
        </div>

        {/* Quick Filter Amenities Row */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar text-xs pb-2">
          <span className="text-zinc-500 font-mono uppercase tracking-wider text-[10px] pl-1">
            FILTER:
          </span>
          {["Wi-Fi", "AC", "Gym", "Kitchen"].map((amenity) => (
            <button
              key={amenity}
              onClick={() =>
                setSelectedAmenity(selectedAmenity === amenity ? null : amenity)
              }
              className={`px-3 py-1.5 rounded-lg border text-xs font-mono transition-all flex items-center gap-1.5 ${
                selectedAmenity === amenity
                  ? "bg-[#F59E0B]/15 border-[#F59E0B] text-[#F59E0B] font-bold"
                  : "bg-[#121216] border-white/[0.08] text-zinc-400 hover:text-white hover:border-white/20"
              }`}
            >
              {amenity === "Wi-Fi" && <Wifi className="w-3.5 h-3.5" />}
              {amenity === "AC" && <Wind className="w-3.5 h-3.5" />}
              {amenity === "Gym" && <Dumbbell className="w-3.5 h-3.5" />}
              <span>{amenity}</span>
            </button>
          ))}

          <button
            onClick={onOpenVerify}
            className="ml-auto hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#F59E0B]/10 border border-[#F59E0B]/25 text-[#F59E0B] text-xs font-mono font-semibold hover:bg-[#F59E0B]/20 transition-colors"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>VERIFY WORK ID TO BOOST INQUIRIES</span>
          </button>
        </div>

        {/* Listing Grid */}
        {filteredListings.length === 0 ? (
          <div className="text-center py-16 bg-[#121216] rounded-2xl border border-white/[0.08]">
            <p className="text-sm text-zinc-400 font-mono">
              No pods match the selected filters.
            </p>
            <button
              onClick={() => {
                setActiveTab("all");
                setSelectedAmenity(null);
              }}
              className="mt-4 px-5 py-2 rounded-lg btn-gradient-amber text-zinc-950 font-bold text-xs font-mono uppercase"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredListings.map((item) => (
              <ListingCard
                key={item.id}
                listing={item as unknown as Listing}
                onSelect={(l) => onSelectListing(l as unknown as ListingItem)}
                onMessage={(l) => onMessageFlatmate(l as unknown as ListingItem)}
                isSavedInitial={savedIds.includes(item.id)}
                onToggleSave={handleToggleSave}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
