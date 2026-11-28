"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  MapPin,
  Building2,
  Users,
  Search,
  Filter,
  ArrowUpRight,
  Sparkles,
  Heart,
  MessageSquare,
} from "lucide-react";
import { ListingItem } from "../website/RoomDetailModal";

interface EditorialListingFeedProps {
  listings: ListingItem[];
  onSelectListing: (listing: ListingItem) => void;
  onMessageFlatmate: (listing: ListingItem) => void;
  onOpenVerify: () => void;
}

export default function EditorialListingFeed({
  listings,
  onSelectListing,
  onMessageFlatmate,
  onOpenVerify,
}: EditorialListingFeedProps) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [femaleOnlyFilter, setFemaleOnlyFilter] = useState(false);

  const filters = [
    "All",
    "ITPL / Whitefield",
    "Manyata Tech Park",
    "Outer Ring Road",
    "Electronic City",
  ];

  const filteredListings = listings.filter((item) => {
    if (
      femaleOnlyFilter &&
      !item.preferences?.some((p) => p.toLowerCase().includes("female"))
    ) {
      return false;
    }

    if (activeFilter !== "All") {
      const target = activeFilter.toLowerCase().split("/")[0].trim();
      const match =
        item.techParkSlug?.toLowerCase().includes(target) ||
        item.location?.toLowerCase().includes(target) ||
        item.society?.toLowerCase().includes(target);
      if (!match) return false;
    }

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const matchTitle = item.title?.toLowerCase().includes(q);
      const matchComp = item.company?.toLowerCase().includes(q);
      const matchLoc = item.location?.toLowerCase().includes(q);
      if (!matchTitle && !matchComp && !matchLoc) return false;
    }

    return true;
  });

  return (
    <section id="explore-pods" className="py-24 bg-[#09090B] border-b border-white/[0.08] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-[#F59E0B] text-xs font-mono tracking-widest uppercase mb-3 font-semibold">
              <span>LIVE LISTING ARCHIVE</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
              Curated Flatmate Pods in Bengaluru
            </h2>
          </div>

          <p className="text-sm text-zinc-400 max-w-md font-sans">
            Directly rent rooms in gated societies. Zero brokerage commission,
            corporate-verified roommates, and lifestyle match scores.
          </p>
        </div>

        {/* Filter Controls Row */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-10 pb-6 border-b border-white/[0.08]">
          {/* Corridor Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all whitespace-nowrap ${
                  activeFilter === filter
                    ? "bg-[#F59E0B] text-zinc-950 font-bold shadow-md"
                    : "bg-[#121216] border border-white/[0.08] text-zinc-400 hover:text-white hover:border-white/20"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Search and Female-Only Toggle */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Filter company or flat..."
                className="w-full bg-[#121216] border border-white/[0.08] text-xs text-zinc-200 placeholder:text-zinc-500 rounded-lg pl-8 pr-3 py-2 focus:outline-none focus:border-[#F59E0B]/50"
              />
            </div>

            <button
              onClick={() => setFemaleOnlyFilter(!femaleOnlyFilter)}
              className={`px-3 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-1.5 whitespace-nowrap ${
                femaleOnlyFilter
                  ? "bg-rose-500/20 text-rose-300 border border-rose-500/40 font-bold"
                  : "bg-[#121216] border border-white/[0.08] text-zinc-400 hover:text-white"
              }`}
            >
              <span>♀ FEMALE ONLY</span>
            </button>
          </div>
        </div>

        {/* Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredListings.map((item) => (
            <div
              key={item.id}
              className="bg-[#121216] rounded-2xl border border-white/[0.08] hover:border-white/25 hover:-translate-y-1 transition-all duration-300 overflow-hidden shadow-xl flex flex-col justify-between group"
            >
              {/* Card Image Area */}
              <div
                onClick={() => onSelectListing(item)}
                className="relative aspect-[16/10] overflow-hidden cursor-pointer"
              >
                <img
                  src={
                    item.images?.[0] ||
                    item.roomImage ||
                    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80"
                  }
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 filter grayscale contrast-[1.1]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-transparent to-transparent opacity-80" />

                {/* Price and Room Badges */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded bg-[#09090B]/80 backdrop-blur-md border border-white/10 text-[10px] font-mono tracking-wider text-[#F59E0B] font-bold uppercase">
                    {item.roomType || "PRIVATE ROOM"}
                  </span>
                  <span className="px-2.5 py-1 rounded bg-white text-zinc-950 font-black text-xs">
                    ₹{item.rent?.toLocaleString()}/mo
                  </span>
                </div>

                {/* Match Score Badge */}
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-[10px] font-mono font-bold">
                  <Sparkles className="w-3 h-3 text-emerald-400" />
                  <span>{item.matchScore || 94}% MATCH</span>
                </div>
              </div>

              {/* Card Content Area */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3
                    onClick={() => onSelectListing(item)}
                    className="text-base font-bold text-white font-display line-clamp-1 hover:text-[#FBBF24] transition-colors cursor-pointer mb-2"
                  >
                    {item.title}
                  </h3>

                  <div className="flex items-center gap-2 text-xs text-zinc-400 mb-3">
                    <MapPin className="w-3.5 h-3.5 text-[#F59E0B] flex-shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </div>

                  {/* Corporate Verified Author Line */}
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-[#F59E0B]/20 text-[#F59E0B] font-bold text-xs flex items-center justify-center font-mono">
                        {item.flatmateName?.[0] || "P"}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white flex items-center gap-1">
                          <span>{item.flatmateName || "Verified Peer"}</span>
                          <ShieldCheck className="w-3.5 h-3.5 text-[#F59E0B]" />
                        </div>
                        <div className="text-[10px] font-mono text-zinc-400">
                          {item.company}
                        </div>
                      </div>
                    </div>

                    <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest px-2 py-0.5 rounded bg-white/[0.04]">
                      0% BROKER
                    </span>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between gap-2">
                  <button
                    onClick={() => onSelectListing(item)}
                    className="text-xs font-mono uppercase tracking-wider text-zinc-300 hover:text-white flex items-center gap-1 transition-colors"
                  >
                    <span>DETAILS</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#F59E0B]" />
                  </button>

                  <button
                    onClick={() => onMessageFlatmate(item)}
                    className="btn-gradient-amber text-zinc-950 font-bold text-xs px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-all shadow-sm"
                  >
                    <MessageSquare className="w-3 h-3" />
                    <span>CONNECT</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredListings.length === 0 && (
          <div className="text-center py-16 bg-[#121216] rounded-2xl border border-white/[0.08] my-8">
            <p className="text-zinc-400 text-sm font-mono">
              No matching pods found for this filter criteria.
            </p>
            <button
              onClick={() => {
                setActiveFilter("All");
                setSearchTerm("");
                setFemaleOnlyFilter(false);
              }}
              className="mt-4 px-4 py-2 rounded-lg bg-[#F59E0B] text-zinc-950 font-bold text-xs uppercase font-mono"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
