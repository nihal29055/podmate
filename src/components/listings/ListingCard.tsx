"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Heart,
  MapPin,
  Car,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
  MessageSquare,
} from "lucide-react";
import { Listing } from "@/types";

interface ListingCardProps {
  listing: Listing;
  onSelect?: (listing: Listing) => void;
  onMessage?: (listing: Listing) => void;
  isSavedInitial?: boolean;
  onToggleSave?: (id: string, saved: boolean) => void;
}

export default function ListingCard({
  listing,
  onSelect,
  onMessage,
  isSavedInitial = false,
  onToggleSave,
}: ListingCardProps) {
  const [saved, setSaved] = useState(isSavedInitial);

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    const nextState = !saved;
    setSaved(nextState);
    onToggleSave?.(listing.id, nextState);
  };

  const rentFormatted =
    typeof listing.rent === "number"
      ? `₹${listing.rent.toLocaleString()}/mo`
      : listing.rent;

  return (
    <div
      onClick={() => onSelect?.(listing)}
      className="bg-[#121216] rounded-2xl p-4 border border-white/[0.08] hover:border-white/25 hover:-translate-y-1 transition-all duration-300 shadow-xl group flex flex-col justify-between cursor-pointer"
    >
      <div>
        {/* Media Preview (Room Photo + Flatmate Box) */}
        <div className="grid grid-cols-2 gap-2.5 h-44 relative mb-3.5">
          {/* Room Photo */}
          <div className="relative rounded-xl overflow-hidden bg-zinc-900 border border-white/[0.06]">
            <img
              src={listing.roomImage}
              alt={listing.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter grayscale contrast-[1.12]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/80 via-transparent to-transparent" />
            <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-[#09090B]/85 backdrop-blur-md border border-white/10 text-[#F59E0B] text-[10px] font-mono uppercase tracking-wider font-semibold">
              {listing.roomType === "shared" ? "SHARED" : "PRIVATE"}
            </span>
          </div>

          {/* Flatmate Box */}
          <div className="relative rounded-xl overflow-hidden bg-[#18181D] border border-white/[0.08] flex flex-col items-center justify-center p-3 text-center">
            <div className="relative mb-2">
              <img
                src={listing.flatmateAvatar}
                alt={listing.flatmateName}
                className="w-14 h-14 rounded-full object-cover border-2 border-white/20 filter grayscale contrast-[1.1]"
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-[#F59E0B] text-zinc-950 rounded-full border-2 border-[#18181D] flex items-center justify-center text-[8px] font-black">
                ✓
              </span>
            </div>
            <div className="text-xs font-bold text-white font-display leading-tight truncate max-w-[120px]">
              {listing.flatmateName}
            </div>
            <div className="text-[10px] font-mono text-[#F59E0B] bg-[#F59E0B]/10 border border-[#F59E0B]/20 px-2 py-0.5 rounded mt-1.5 truncate max-w-[120px]">
              {listing.company} ✓
            </div>

            {/* Heart bookmark button */}
            <button
              type="button"
              onClick={handleSave}
              className="absolute top-2 right-2 w-7 h-7 rounded-full bg-[#09090B]/70 backdrop-blur-md border border-white/10 flex items-center justify-center text-zinc-400 hover:text-rose-400 transition-colors"
              title={saved ? "Remove bookmark" : "Save listing"}
            >
              <Heart
                className={`w-3.5 h-3.5 ${
                  saved ? "fill-rose-500 text-rose-500" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* Price & Zero Broker Pill */}
        <div className="flex items-center justify-between mb-2">
          <div className="text-lg font-extrabold text-white font-display tracking-tight">
            {rentFormatted}
          </div>
          <div className="text-[10px] font-mono font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded border border-emerald-500/20">
            0% BROKERAGE
          </div>
        </div>

        {/* Title */}
        <h3 className="text-sm font-bold text-zinc-100 font-display line-clamp-1 mb-1.5 group-hover:text-[#FBBF24] transition-colors">
          {listing.title}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-xs text-zinc-400 mb-2.5">
          <MapPin className="w-3.5 h-3.5 text-[#F59E0B] flex-shrink-0" />
          <span className="truncate">{listing.location}</span>
        </div>

        {/* Commute note */}
        {listing.commute && (
          <div className="flex items-center gap-1.5 text-[11px] text-zinc-300 bg-white/[0.04] border border-white/[0.06] px-2.5 py-1.5 rounded-lg mb-3 font-mono">
            <Car className="w-3 h-3 text-[#F59E0B] flex-shrink-0" />
            <span className="truncate">{listing.commute}</span>
          </div>
        )}

        {/* Preferences & Match Score */}
        <div className="flex items-center justify-between gap-1 mb-3">
          <div className="flex flex-wrap gap-1">
            {listing.preferences?.slice(0, 2).map((pref, i) => (
              <span
                key={i}
                className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.05] border border-white/[0.08] text-zinc-300"
              >
                {pref}
              </span>
            ))}
          </div>
          <span className="text-[10px] font-mono font-bold text-[#F59E0B] bg-[#F59E0B]/10 border border-[#F59E0B]/20 px-2 py-0.5 rounded flex-shrink-0 flex items-center gap-1">
            <Sparkles className="w-2.5 h-2.5" />
            {listing.matchScore}%
          </span>
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between gap-2">
        <Link
          href={`/listing/${listing.id}`}
          onClick={(e) => e.stopPropagation()}
          className="text-xs font-mono uppercase tracking-wider text-zinc-300 hover:text-white px-2 py-1 rounded hover:bg-white/[0.04] transition-colors flex items-center gap-1"
        >
          <span>DETAILS</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#F59E0B]" />
        </Link>

        {onMessage && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onMessage(listing);
            }}
            className="btn-gradient-amber text-zinc-950 font-bold text-xs px-3.5 py-1.5 rounded-lg active:scale-95 transition-all flex items-center gap-1.5"
          >
            <MessageSquare className="w-3 h-3" />
            <span>CONNECT</span>
          </button>
        )}
      </div>
    </div>
  );
}
