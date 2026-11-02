"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Heart,
  MapPin,
  Car,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Wifi,
  Wind,
  Dumbbell,
  ArrowRight,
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
      className="bg-white rounded-3xl p-4 border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-mercury-300/80 transition-all duration-300 group flex flex-col justify-between cursor-pointer"
    >
      <div>
        {/* Media Preview (Dual: Room Photo + Flatmate Card) */}
        <div className="grid grid-cols-2 gap-2 h-44 relative mb-3">
          {/* Room Photo */}
          <div className="relative rounded-2xl overflow-hidden bg-slate-900">
            <img
              src={listing.roomImage}
              alt={listing.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <span className="absolute bottom-2 left-2 px-2.5 py-0.5 rounded-md bg-black/65 backdrop-blur-sm text-white text-[10px] font-bold">
              {listing.roomType === "shared" ? "Shared Room" : "Private Room"}
            </span>
          </div>

          {/* Flatmate Box */}
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-mercury-50/80 via-sun-50/50 to-moon border border-slate-100 flex flex-col items-center justify-center p-3 text-center">
            <div className="relative mb-1.5">
              <img
                src={listing.flatmateAvatar}
                alt={listing.flatmateName}
                className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-xs"
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-sky-500 text-white rounded-full border-2 border-white flex items-center justify-center text-[7px] font-black">
                ✓
              </span>
            </div>
            <div className="text-xs font-extrabold text-slate-800 leading-tight truncate max-w-[120px]">
              {listing.flatmateName}
            </div>
            <div className="text-[10px] text-sky-700 font-bold bg-sky-100/80 px-2 py-0.2 rounded-full mt-1 truncate max-w-[120px]">
              {listing.company} Verified ✓
            </div>

            {/* Heart bookmark button */}
            <button
              type="button"
              onClick={handleSave}
              className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 backdrop-blur-sm shadow-xs flex items-center justify-center text-slate-400 hover:text-rose-500 transition-colors"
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

        {/* Price & Society */}
        <div className="flex items-center justify-between mb-1.5">
          <div className="text-lg font-black text-slate-900">
            {rentFormatted}
          </div>
          <div className="text-xs font-bold text-mercury-700 bg-mercury-50 px-2.5 py-0.5 rounded-full border border-mercury-200">
            0% Brokerage
          </div>
        </div>

        {/* Title */}
        <h3 className="text-sm font-bold text-slate-800 line-clamp-1 mb-1 group-hover:text-mercury-700 transition-colors">
          {listing.title}
        </h3>

        {/* Location & Society */}
        <div className="flex items-center gap-1 text-xs text-slate-500 mb-2 font-medium">
          <MapPin className="w-3.5 h-3.5 text-mercury-600 flex-shrink-0" />
          <span className="truncate">{listing.location}</span>
        </div>

        {/* Commute note */}
        {listing.commute && (
          <div className="flex items-center gap-1 text-[11px] text-sky-800 bg-sky-50/80 px-2.5 py-1 rounded-xl mb-3 font-semibold">
            <Car className="w-3 h-3 text-sky-600 flex-shrink-0" />
            <span className="truncate">{listing.commute}</span>
          </div>
        )}

        {/* Preferences & Match Score */}
        <div className="flex items-center justify-between gap-1 mb-3">
          <div className="flex flex-wrap gap-1">
            {listing.preferences?.slice(0, 2).map((pref, i) => (
              <span
                key={i}
                className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-medium"
              >
                {pref}
              </span>
            ))}
          </div>
          <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full flex-shrink-0">
            {listing.matchScore}% Match
          </span>
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        <Link
          href={`/listing/${listing.id}`}
          onClick={(e) => e.stopPropagation()}
          className="text-xs font-bold text-slate-600 hover:text-slate-900 px-2.5 py-1.5 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-1"
        >
          <span>Details</span>
          <ArrowRight className="w-3 h-3" />
        </Link>

        {onMessage && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onMessage(listing);
            }}
            className="px-4 py-2 rounded-full bg-gradient-to-r from-mercury-600 to-mercury-500 text-white font-bold text-xs shadow-sm shadow-mercury-500/20 hover:opacity-95 active:scale-95 transition-all flex items-center gap-1.5"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Message</span>
          </button>
        )}
      </div>
    </div>
  );
}

