"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  X,
  Share2,
  Heart,
  MapPin,
  Wifi,
  Wind,
  Dumbbell,
  UtensilsCrossed,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Home,
  Check,
  Clock,
  Car,
  Briefcase,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";

export interface ListingItem {
  id: string;
  title: string;
  rent: string | number;
  deposit?: string | number;
  location: string;
  society: string;
  commute?: string;
  amenities: string[];
  preferences: string[];
  roomImage: string;
  images?: string[];
  flatmateAvatar: string;
  flatmateName: string;
  flatmateRole: string;
  company: string;
  verified: boolean;
  matchScore: number;
  description: string;
  citySlug?: string;
  techParkSlug?: string;
  roomType?: string;
  flatmateId?: string;
  isBoosted?: boolean;
  createdAt?: string;
}

interface RoomDetailModalProps {
  listing: ListingItem | null;
  onClose: () => void;
  onMessage: (listing: ListingItem) => void;
}

export default function RoomDetailModal({
  listing,
  onClose,
  onMessage,
}: RoomDetailModalProps) {
  if (!listing) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isSaved, setIsSaved] = useState(false);

  const images = [
    listing.roomImage,
    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-hidden shadow-2xl border border-slate-100 flex flex-col relative animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white/95 sticky top-0 z-20">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-teal-800 bg-teal-50 border border-teal-200 px-3 py-1 rounded-full flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
              Verified Room Listing
            </span>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
              {listing.matchScore}% Compatibility Match
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsSaved(!isSaved)}
              className={`p-2 rounded-full border transition-colors ${
                isSaved
                  ? "bg-rose-50 border-rose-200 text-rose-600"
                  : "border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50"
              }`}
            >
              <Heart
                className={`w-4 h-4 ${
                  isSaved ? "fill-rose-500 text-rose-500" : ""
                }`}
              />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-full border border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Main Photo Gallery */}
          <div className="space-y-3">
            <div className="relative h-72 sm:h-80 rounded-2xl overflow-hidden bg-slate-900 group">
              <img
                src={images[activeImageIndex]}
                alt={listing.title}
                className="w-full h-full object-cover transition-opacity duration-300"
              />
              <div className="absolute bottom-4 left-4 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-bold flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-teal-300" />
                <span>{listing.society}</span>
              </div>
              <div className="absolute bottom-4 right-4 px-4 py-1.5 rounded-full bg-teal-600 text-white text-base font-black shadow-lg">
                {typeof listing.rent === "number" ? `₹${listing.rent.toLocaleString()}/mo` : listing.rent}
              </div>
            </div>

            {/* Thumbnail Row */}
            <div className="flex items-center gap-3">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-20 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                    activeImageIndex === idx
                      ? "border-teal-500 ring-2 ring-teal-500/20 scale-105"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Title & Location Header */}
          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              {listing.title}
            </h2>
            <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-slate-500 font-medium">
              <span className="flex items-center gap-1 text-slate-700">
                <MapPin className="w-3.5 h-3.5 text-teal-600" />
                {listing.location}
              </span>
              <span className="flex items-center gap-1 text-sky-700 font-semibold bg-sky-50 px-2.5 py-0.5 rounded-full">
                <Car className="w-3.5 h-3.5 text-sky-600" />
                {listing.commute || "Quick commute to nearby IT corridors"}
              </span>
            </div>
          </div>

          {/* Lister Profile Box (The core feature from reference image) */}
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-teal-50/80 via-sky-50/60 to-white border border-teal-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="relative">
                <img
                  src={listing.flatmateAvatar}
                  alt={listing.flatmateName}
                  className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm"
                />
                <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-sky-500 text-white rounded-full border-2 border-white flex items-center justify-center text-[9px] font-bold">
                  ✓
                </span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-base text-slate-900">
                    {listing.flatmateName}
                  </span>
                  <span className="text-xs bg-sky-100 text-sky-800 font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                    <Briefcase className="w-3 h-3 text-sky-700" />
                    {listing.company} Verified ✓
                  </span>
                </div>
                <p className="text-xs text-slate-600 font-medium mt-0.5">
                  {listing.flatmateRole} • Non-smoker • Early Bird
                </p>
              </div>
            </div>

            <button
              onClick={() => onMessage(listing)}
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-sky-500 to-teal-600 text-white font-bold text-xs shadow-md shadow-teal-500/20 hover:opacity-95 transition-all flex items-center justify-center gap-1.5 flex-shrink-0"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Chat with {listing.flatmateName.split(" ")[0]}</span>
            </button>
          </div>

          {/* Cost Breakdown Grid */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-3">
              Transparent Cost Breakdown (0% Brokerage)
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="text-[11px] text-slate-500 font-semibold">
                  Monthly Rent
                </div>
                <div className="text-sm font-black text-slate-900 mt-1">
                  {listing.rent}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="text-[11px] text-slate-500 font-semibold">
                  Security Deposit
                </div>
                <div className="text-sm font-black text-slate-900 mt-1">
                  {typeof listing.deposit === "number" ? `₹${listing.deposit.toLocaleString()}` : (listing.deposit || "1 Month Rent")}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="text-[11px] text-slate-500 font-semibold">
                  Maintenance
                </div>
                <div className="text-sm font-black text-emerald-600 mt-1">
                  Included
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="text-[11px] text-slate-500 font-semibold">
                  Brokerage Fee
                </div>
                <div className="text-sm font-black text-emerald-600 mt-1">
                  ₹0 (Direct)
                </div>
              </div>
            </div>
          </div>

          {/* Flat Amenities Grid */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-3">
              Flat Amenities & Facilities
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { label: "High-Speed Wi-Fi (300 Mbps)", icon: Wifi },
                { label: "Air Conditioned Room", icon: Wind },
                { label: "Full Modular Kitchen", icon: UtensilsCrossed },
                { label: "Clubhouse & Gym Access", icon: Dumbbell },
                { label: "24/7 Gated Security", icon: ShieldCheck },
                { label: "Washing Machine & Fridge", icon: Home },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-2 text-xs font-semibold text-slate-700"
                  >
                    <Icon className="w-4 h-4 text-teal-600 flex-shrink-0" />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Description & Rules */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">
              House Rules & Flatmate Vibes
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed font-normal bg-slate-50 p-4 rounded-2xl border border-slate-100">
              {listing.description}
            </p>
          </div>
        </div>

        {/* Modal Bottom Sticky Action Bar */}
        <div className="px-6 py-4 border-t border-slate-100 bg-white flex items-center justify-between gap-4 sticky bottom-0 z-20">
          <div>
            <div className="text-xs text-slate-400 font-semibold">
              Total Monthly Cost
            </div>
            <div className="text-xl font-black text-slate-900">
              {listing.rent}
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href={`/listing/${listing.id}`}
              className="px-4 py-2.5 rounded-full border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold text-xs flex items-center gap-1.5 transition-colors"
            >
              <span>Full Page</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <button
              onClick={() => onMessage(listing)}
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-sky-500 to-teal-600 text-white font-bold text-xs sm:text-sm shadow-md shadow-teal-500/25 hover:opacity-95 transition-all flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Message Flatmate</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

