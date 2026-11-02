"use client";

import React, { useState } from "react";
import {
  Menu,
  Bell,
  MapPin,
  Search,
  SlidersHorizontal,
  Wifi,
  Wind,
  Dumbbell,
  Heart,
  ShieldCheck,
  ChevronDown,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

interface FindFlatmatesProps {
  onSelectListing?: (id: string) => void;
  onMessageFlatmate?: (id: string) => void;
  onOpenFilter?: () => void;
}

export default function FindFlatmatesScreen({
  onSelectListing,
  onMessageFlatmate,
  onOpenFilter,
}: FindFlatmatesProps) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [savedIds, setSavedIds] = useState<string[]>(["1"]);

  const toggleSave = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const listings = [
    {
      id: "1",
      title: "Private Room in 3BHK Luxury Highrise",
      rent: "₹12,000/mo",
      location: "Whitefield, Bengaluru",
      amenities: ["Wi-Fi", "AC", "Gym"],
      preferences: ["Non-smoker", "Vegetarian preferred"],
      roomImage:
        "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80",
      flatmateAvatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      flatmateName: "Priya Sharma",
      companies: ["Capgemini", "TCS"],
      verified: true,
    },
    {
      id: "2",
      title: "Master Bedroom with Attached Balcony",
      rent: "₹14,500/mo",
      location: "ITPL Main Rd, Whitefield",
      amenities: ["Wi-Fi", "AC", "Gym"],
      preferences: ["Tech Professional", "Pet friendly"],
      roomImage:
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80",
      flatmateAvatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      flatmateName: "Amit Kumar",
      companies: ["Amazon", "Capgemini"],
      verified: true,
    },
    {
      id: "3",
      title: "Spacious Room in Gated Techie Society",
      rent: "₹11,500/mo",
      location: "Kadugodi, Near Metro",
      amenities: ["Wi-Fi", "AC", "Power Backup"],
      preferences: ["Non-smoker", "Quiet vibes"],
      roomImage:
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80",
      flatmateAvatar:
        "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80",
      flatmateName: "Rohan Deshmukh",
      companies: ["Infosys"],
      verified: true,
    },
  ];

  return (
    <div className="flex flex-col h-full bg-slate-50 text-slate-800 select-none overflow-hidden">
      {/* Top Gradient Header */}
      <div className="bg-gradient-to-r from-sky-500 to-teal-500 text-white p-4 pb-5 rounded-b-[1.75rem] shadow-sm flex-shrink-0 space-y-3">
        {/* Top Navbar Row */}
        <div className="flex items-center justify-between">
          <button className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center hover:bg-white/25 transition-colors">
            <Menu className="w-5 h-5" />
          </button>

          <div className="text-xl font-black tracking-tight text-white flex items-center gap-0.5">
            <span>Pod</span>
            <span className="text-teal-200">Mate</span>
          </div>

          <div className="relative">
            <button className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center hover:bg-white/25 transition-colors">
              <Bell className="w-4 h-4" />
            </button>
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white"></span>
          </div>
        </div>

        {/* Location Dropdown selector */}
        <button className="inline-flex items-center gap-1.5 text-xs font-medium bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded-full transition-colors text-white">
          <MapPin className="w-3.5 h-3.5 text-teal-200" />
          <span>Whitefield, Bengaluru</span>
          <ChevronDown className="w-3.5 h-3.5 opacity-80" />
        </button>

        {/* Search Bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="Rent range, preferences..."
            className="w-full pl-9 pr-10 py-2.5 text-xs rounded-2xl bg-white text-slate-800 placeholder-slate-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <button
            onClick={onOpenFilter}
            className="w-7 h-7 rounded-xl bg-teal-50 text-teal-700 absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center justify-center hover:bg-teal-100"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Filter Chips Bar */}
      <div className="px-4 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar flex-shrink-0 text-xs">
        <button
          onClick={() => setActiveFilter("verified")}
          className="flex-shrink-0 px-3 py-1.5 rounded-full bg-teal-500 text-white font-medium flex items-center gap-1.5 shadow-sm"
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>LinkedIn/Work Email Verified</span>
        </button>

        <button
          onClick={onOpenFilter}
          className="flex-shrink-0 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 font-medium flex items-center gap-1 hover:border-slate-300"
        >
          <SlidersHorizontal className="w-3 h-3 text-slate-500" />
          <span>Filter</span>
          <ChevronDown className="w-3 h-3 opacity-60" />
        </button>

        <button className="flex-shrink-0 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 font-medium hover:border-slate-300">
          Under ₹15k
        </button>
      </div>

      {/* Feed Cards List */}
      <div className="flex-1 overflow-y-auto px-4 pb-6 space-y-4">
        {listings.map((item) => (
          <div
            key={item.id}
            onClick={() => onSelectListing?.(item.id)}
            className="bg-white rounded-3xl p-3 border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer group"
          >
            {/* Top Media Row: Room Photo & Flatmate Photo */}
            <div className="grid grid-cols-2 gap-2 h-36 relative mb-2.5">
              <div className="relative rounded-2xl overflow-hidden bg-slate-100">
                <img
                  src={item.roomImage}
                  alt="Room"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-sm text-white text-[10px] font-semibold">
                  Private Room
                </span>
              </div>

              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-amber-50 to-teal-50 border border-slate-100 flex items-center justify-center p-2">
                <img
                  src={item.flatmateAvatar}
                  alt={item.flatmateName}
                  className="w-20 h-20 rounded-full object-cover shadow-sm border-2 border-white"
                />
                <button
                  onClick={(e) => toggleSave(item.id, e)}
                  className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 backdrop-blur shadow-sm flex items-center justify-center text-slate-400 hover:text-rose-500"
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
              <div className="font-extrabold text-base text-slate-900">
                {item.rent}
              </div>
              <div className="flex items-center gap-2 text-slate-400 text-xs">
                <div className="flex items-center gap-0.5" title="Wi-Fi">
                  <Wifi className="w-3.5 h-3.5 text-teal-600" />
                  <span className="text-[10px] font-semibold text-slate-600">
                    Wi-Fi
                  </span>
                </div>
                <div className="flex items-center gap-0.5" title="AC">
                  <Wind className="w-3.5 h-3.5 text-sky-600" />
                  <span className="text-[10px] font-semibold text-slate-600">
                    AC
                  </span>
                </div>
                <div className="flex items-center gap-0.5" title="Gym">
                  <Dumbbell className="w-3.5 h-3.5 text-indigo-600" />
                  <span className="text-[10px] font-semibold text-slate-600">
                    Gym
                  </span>
                </div>
              </div>
            </div>

            {/* Location & Tags */}
            <div className="text-xs text-slate-500 flex items-center gap-1 mb-2 font-medium">
              <MapPin className="w-3 h-3 text-slate-400" />
              <span>{item.location}</span>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-3">
              {item.preferences.map((pref, i) => (
                <span
                  key={i}
                  className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-medium"
                >
                  {pref}
                </span>
              ))}
            </div>

            {/* Bottom Flatmate Row & CTA */}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="relative">
                  <img
                    src={item.flatmateAvatar}
                    alt=""
                    className="w-7 h-7 rounded-full object-cover border border-slate-200"
                  />
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-white"></span>
                </div>
                <div className="flex flex-col">
                  <div className="text-[11px] font-bold text-slate-800">
                    {item.flatmateName}
                  </div>
                  <div className="flex items-center gap-1">
                    {item.companies.map((c, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-0.5 text-[9px] font-bold text-sky-700 bg-sky-50 px-1.5 py-0.2 rounded"
                      >
                        {c}
                        <CheckCircle2 className="w-2.5 h-2.5 text-sky-600 inline" />
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onMessageFlatmate?.(item.id);
                }}
                className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-sky-500 to-teal-600 text-white font-bold text-xs shadow-sm shadow-teal-500/20 hover:opacity-95 active:scale-95 transition-all"
              >
                Message Flatmate
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

