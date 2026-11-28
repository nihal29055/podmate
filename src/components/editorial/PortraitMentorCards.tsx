"use client";

import React from "react";
import { ShieldCheck, MapPin, Building, ArrowUpRight } from "lucide-react";
import { ListingItem } from "../website/RoomDetailModal";

interface PortraitMentorCardsProps {
  listings: ListingItem[];
  onSelectListing: (listing: ListingItem) => void;
  onMessageFlatmate: (listing: ListingItem) => void;
}

export default function PortraitMentorCards({
  listings,
  onSelectListing,
  onMessageFlatmate,
}: PortraitMentorCardsProps) {
  // Use first 4-8 listings as peer portrait features
  const featured = listings.slice(0, 4);

  return (
    <section className="py-20 bg-[#09090B] border-b border-white/[0.08] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/25 text-[#F59E0B] text-xs font-mono tracking-widest uppercase mb-3">
              <span>ACTIVE RESIDENT PODS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
              Meet Flatmates Looking for Roommates
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md font-sans">
            Every profile has 100% verified work or educational credentials.
            Direct peer connections with zero middlemen.
          </p>
        </div>

        {/* 3:4 Aspect Ratio Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectListing(item)}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer bg-[#121216] border border-white/[0.08] hover:border-white/25 transition-all duration-300 hover:-translate-y-1 shadow-xl"
            >
              {/* Background Image with 1.04x Scale on Hover */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 ease-out group-hover:scale-105 filter grayscale contrast-[1.15]"
                style={{
                  backgroundImage: `url(${item.images?.[0] || item.roomImage || "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"})`,
                }}
              />

              {/* Deep Bottom Linear Vignette */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to top, #09090B 12%, rgba(9,9,11,0.85) 45%, transparent 75%)",
                }}
              />

              {/* Top Badges */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                <span className="px-2.5 py-1 rounded-md bg-[#09090B]/80 backdrop-blur-md border border-white/10 text-[10px] font-mono tracking-wider text-[#F59E0B] font-semibold uppercase">
                  {item.roomType || "PRIVATE ROOM"}
                </span>
                <span className="px-2.5 py-1 rounded-md bg-white/90 text-zinc-950 font-black text-xs">
                  ₹{item.rent?.toLocaleString()}/mo
                </span>
              </div>

              {/* Bottom Info Stack */}
              <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-col">
                <div className="flex items-center gap-1.5 text-xs text-white font-bold mb-1">
                  <span>{item.flatmateName || "Verified Member"}</span>
                  <ShieldCheck className="w-3.5 h-3.5 text-[#F59E0B]" />
                </div>

                <div className="text-[11px] font-mono text-zinc-300 flex items-center gap-1.5 mb-1">
                  <span className="px-1.5 py-0.5 rounded bg-white/10 border border-white/10 text-white font-semibold">
                    {item.company}
                  </span>
                  <span className="text-zinc-500">•</span>
                  <span className="truncate">{item.flatmateRole || "Engineer"}</span>
                </div>

                <div className="text-[11px] text-zinc-400 flex items-center gap-1 mt-1 font-sans">
                  <MapPin className="w-3 h-3 text-[#F59E0B] flex-shrink-0" />
                  <span className="truncate">{item.location}</span>
                </div>

                {/* Hover Quick Action */}
                <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#F59E0B]">
                    VIEW POD DETAILS
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#F59E0B]" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
