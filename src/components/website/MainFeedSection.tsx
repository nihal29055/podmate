"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Wifi,
  Wind,
  Dumbbell,
  Heart,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  SlidersHorizontal,
  Car,
  Briefcase,
  Users,
  Home,
  ArrowRight,
} from "lucide-react";
import { ListingItem } from "./RoomDetailModal";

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

  const toggleSave = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const filteredListings = listings.filter((item) => {
    if (activeTab === "female") {
      return item.preferences.some((p) => p.toLowerCase().includes("female"));
    }
    if (activeTab === "budget") {
      const num = typeof item.rent === "number" ? item.rent : parseInt(String(item.rent).replace(/[^0-9]/g, ""), 10);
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
    <section id="feed" className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header & Subtitle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-800 bg-teal-100/70 px-3 py-1 rounded-full mb-2 border border-teal-200">
              <Sparkles className="w-3.5 h-3.5 text-teal-600" />
              <span>Live Verified Listings in Whitefield &amp; Tech Parks</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Explore Available Rooms &amp; Pods
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Direct connection with verified flatmates. Zero middleman or brokerage.
            </p>
          </div>

          {/* Quick Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar bg-white p-1.5 rounded-2xl border border-slate-200 shadow-2xs">
            <button
              onClick={() => {
                setActiveTab("all");
                setSelectedAmenity(null);
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === "all" && !selectedAmenity
                  ? "bg-gradient-to-r from-sky-500 to-teal-600 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              All Rooms ({listings.length})
            </button>
            <button
              onClick={() => {
                setActiveTab("techies");
                setSelectedAmenity(null);
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === "techies"
                  ? "bg-gradient-to-r from-sky-500 to-teal-600 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Tech Cohorts (Capgemini/Amazon)
            </button>
            <button
              onClick={() => {
                setActiveTab("female");
                setSelectedAmenity(null);
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === "female"
                  ? "bg-gradient-to-r from-sky-500 to-teal-600 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Female-Only Pods
            </button>
            <button
              onClick={() => {
                setActiveTab("budget");
                setSelectedAmenity(null);
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === "budget"
                  ? "bg-gradient-to-r from-sky-500 to-teal-600 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Budget &lt; ₹13,000
            </button>
          </div>
        </div>

        {/* Quick Filter Amenities Row */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar text-xs">
          <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px] pl-1">
            Quick Filter:
          </span>
          {["Wi-Fi", "AC", "Gym", "Kitchen"].map((amenity) => (
            <button
              key={amenity}
              onClick={() =>
                setSelectedAmenity(selectedAmenity === amenity ? null : amenity)
              }
              className={`px-3 py-1.5 rounded-full border text-xs font-semibold transition-all flex items-center gap-1.5 ${
                selectedAmenity === amenity
                  ? "bg-teal-500 border-teal-500 text-white shadow-2xs font-bold"
                  : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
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
            className="ml-auto hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold hover:bg-amber-100 transition-colors"
          >
            <ShieldCheck className="w-4 h-4 text-amber-600" />
            <span>Verify your work email to boost inquiries</span>
          </button>
        </div>

        {/* Responsive Listing Grid (1 col mobile, 2 col tablet, 3 col desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredListings.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectListing(item)}
              className="bg-white rounded-3xl p-4 border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-teal-300/80 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
            >
              <div>
                {/* Dual Media Preview (Inspired by reference mockup: Room + Flatmate Photo) */}
                <div className="grid grid-cols-2 gap-2 h-44 relative mb-3">
                  {/* Left: Room Photograph */}
                  <div className="relative rounded-2xl overflow-hidden bg-slate-900">
                    <img
                      src={item.roomImage}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute bottom-2 left-2 px-2.5 py-0.5 rounded-md bg-black/65 backdrop-blur-sm text-white text-[10px] font-bold">
                      Private Room
                    </span>
                  </div>

                  {/* Right: Flatmate Preview & Save button */}
                  <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-amber-50 via-teal-50 to-sky-50 border border-slate-100 flex flex-col items-center justify-center p-3 text-center">
                    <div className="relative mb-1.5">
                      <img
                        src={item.flatmateAvatar}
                        alt={item.flatmateName}
                        className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm"
                      />
                      <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-sky-500 text-white rounded-full border-2 border-white flex items-center justify-center text-[7px] font-black">
                        ✓
                      </span>
                    </div>
                    <div className="text-xs font-extrabold text-slate-800 leading-tight">
                      {item.flatmateName}
                    </div>
                    <div className="text-[10px] text-sky-700 font-bold bg-sky-100/80 px-2 py-0.2 rounded-full mt-1">
                      {item.company} Verified ✓
                    </div>

                    {/* Heart button */}
                    <button
                      onClick={(e) => toggleSave(item.id, e)}
                      className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 backdrop-blur-sm shadow-xs flex items-center justify-center text-slate-400 hover:text-rose-500 transition-colors"
                    >
                      <Heart
                        className={`w-3.5 h-3.5 ${
                          savedIds.includes(item.id)
                            ? "fill-rose-500 text-rose-500"
                            : ""
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Price & Amenities Row */}
                <div className="flex items-center justify-between mb-1.5">
                  <div className="text-lg font-black text-slate-900">
                    {typeof item.rent === "number" ? `₹${item.rent.toLocaleString()}/mo` : item.rent}
                  </div>
                  <div className="flex items-center gap-2 text-slate-500 text-xs">
                    {item.amenities.slice(0, 3).map((amenity, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-bold text-[10px]"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Title & Location */}
                <h3 className="text-sm font-bold text-slate-800 line-clamp-1 mb-1 group-hover:text-teal-700 transition-colors">
                  {item.title}
                </h3>

                <div className="flex items-center gap-1 text-xs text-slate-500 mb-2 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-teal-600 flex-shrink-0" />
                  <span className="truncate">{item.location}</span>
                </div>

                {/* Commute & Society Tag */}
                <div className="flex items-center gap-1 text-[11px] text-sky-800 bg-sky-50/80 px-2.5 py-1 rounded-xl mb-3 font-semibold">
                  <Car className="w-3 h-3 text-sky-600 flex-shrink-0" />
                  <span className="truncate">{item.commute}</span>
                </div>

                {/* Compatibility and tags */}
                <div className="flex items-center justify-between gap-1 mb-3">
                  <div className="flex flex-wrap gap-1">
                    {item.preferences.slice(0, 2).map((pref, i) => (
                      <span
                        key={i}
                        className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-medium"
                      >
                        {pref}
                      </span>
                    ))}
                  </div>
                  <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full flex-shrink-0">
                    {item.matchScore}% Match
                  </span>
                </div>
              </div>

              {/* Bottom Action Footer */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <Link
                  href={`/listing/${item.id}`}
                  onClick={(e) => e.stopPropagation()}
                  className="text-xs font-bold text-slate-600 hover:text-slate-900 px-2.5 py-1.5 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-1"
                >
                  <span>Details</span>
                  <ArrowRight className="w-3 h-3 text-slate-400" />
                </Link>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onMessageFlatmate(item);
                  }}
                  className="px-4 py-2 rounded-full bg-gradient-to-r from-sky-500 to-teal-600 text-white font-bold text-xs shadow-sm shadow-teal-500/20 hover:opacity-95 active:scale-95 transition-all flex items-center gap-1.5"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Message Flatmate</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

