"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import InboxChatDrawer from "@/components/website/InboxChatDrawer";
import ConnectRequestModal from "@/components/requests/ConnectRequestModal";
import { initialMockListings } from "@/lib/db/mock-store";
import { Listing } from "@/types";
import {
  ArrowLeft,
  MapPin,
  Wifi,
  Wind,
  Dumbbell,
  UtensilsCrossed,
  ShieldCheck,
  CheckCircle2,
  Heart,
  Share2,
  Car,
  Home,
  Briefcase,
} from "lucide-react";

export default function ListingDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const [listing, setListing] = useState<Listing>(() =>
    initialMockListings.find((l) => l.id === id) || initialMockListings[0]
  );
  const [loading, setLoading] = useState(false);

  const [isSaved, setIsSaved] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isConnectOpen, setIsConnectOpen] = useState(false);
  const [isInboxOpen, setIsInboxOpen] = useState(false);

  useEffect(() => {
    let isMounted = true;
    async function loadListing() {
      if (!id) return;
      try {
        setLoading(true);
        const res = await fetch(`/api/listings/${id}`);
        if (res.ok) {
          const data = await res.json();
          if (data.listing && isMounted) {
            setListing(data.listing);
          }
        }
      } catch (err) {
        console.warn("Could not fetch listing dynamically:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadListing();
    return () => {
      isMounted = false;
    };
  }, [id]);

  const images = [
    listing.roomImage,
    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
  ];

  return (
    <div className="min-h-screen bg-moon flex flex-col justify-between">
      <Navbar onOpenInbox={() => setIsInboxOpen(true)} />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-6">
        {/* Back Link */}
        <Link
          href="/search"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Listings</span>
        </Link>

        {/* Gallery */}
        <div className="space-y-3">
          <div className="relative h-80 sm:h-96 rounded-3xl overflow-hidden bg-slate-900 shadow-md">
            <img
              src={images[activeImageIndex]}
              alt={listing.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4 flex items-center gap-2">
              <button
                onClick={() => setIsSaved(!isSaved)}
                className={`p-2.5 rounded-full backdrop-blur-md transition-colors ${
                  isSaved
                    ? "bg-rose-500 text-white"
                    : "bg-black/40 text-white hover:bg-black/60"
                }`}
              >
                <Heart className={`w-4 h-4 ${isSaved ? "fill-white" : ""}`} />
              </button>
            </div>
            <div className="absolute bottom-4 left-4 px-4 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-bold flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-mercury-400" />
              <span>{listing.society}</span>
            </div>
            <div className="absolute bottom-4 right-4 px-5 py-2 rounded-full bg-mercury-600 text-white text-lg font-black shadow-lg">
              ₹{listing.rent.toLocaleString()}/mo
            </div>
          </div>

          <div className="flex items-center gap-3">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImageIndex(i)}
                className={`w-24 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                  activeImageIndex === i
                    ? "border-mercury-500 scale-105"
                    : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Title & Info */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-mercury-800 bg-mercury-50 border border-mercury-200 px-3 py-0.5 rounded-full">
              Verified Listing
            </span>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
              {listing.matchScore}% Match
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            {listing.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-mercury-600" />
              {listing.location}
            </span>
            <span className="flex items-center gap-1 text-sky-700 font-semibold bg-sky-50 px-2.5 py-0.5 rounded-full">
              <Car className="w-3.5 h-3.5 text-sky-600" />
              5 mins to ITPL Tech Park
            </span>
          </div>
        </div>

        {/* Lister Profile Card */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={listing.flatmateAvatar}
                alt={listing.flatmateName}
                className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md"
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-mercury-500 text-white rounded-full border-2 border-white flex items-center justify-center text-[9px] font-black">
                ✓
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-extrabold text-slate-900">
                  {listing.flatmateName}
                </span>
                <span className="text-xs bg-sky-100 text-sky-800 font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Briefcase className="w-3 h-3 text-sky-700" />
                  {listing.company} Verified ✓
                </span>
              </div>
              <div className="text-xs text-slate-500 font-medium mt-0.5">
                {listing.flatmateRole} • Non-smoker • Vegetarian friendly
              </div>
            </div>
          </div>

          <button
            onClick={() => setIsConnectOpen(true)}
            className="w-full sm:w-auto px-6 py-3 rounded-full bg-gradient-to-r from-mercury-600 to-mercury-500 text-white font-bold text-xs shadow-md shadow-mercury-500/25 hover:opacity-95 transition-all flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Connect &amp; Unlock WhatsApp</span>
          </button>
        </div>

        {/* Cost Breakdown */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">
            Transparent Cost Breakdown (0% Brokerage)
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="text-[10px] font-bold text-slate-400">Monthly Rent</div>
              <div className="text-base font-black text-slate-900 mt-1">
                ₹{listing.rent.toLocaleString()}/mo
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="text-[10px] font-bold text-slate-400">Security Deposit</div>
              <div className="text-base font-black text-slate-900 mt-1">
                ₹{listing.deposit.toLocaleString()}
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="text-[10px] font-bold text-slate-400">Maintenance</div>
              <div className="text-base font-black text-emerald-600 mt-1">Included</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-mercury-50 border border-mercury-200">
              <div className="text-[10px] font-bold text-mercury-800">Brokerage Fee</div>
              <div className="text-base font-black text-mercury-700 mt-1">₹0 (Zero)</div>
            </div>
          </div>
        </div>

        {/* Amenities Grid */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">
            Amenities &amp; Facilities
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "High-Speed Wi-Fi", icon: Wifi },
              { label: "Air Conditioning", icon: Wind },
              { label: "Modular Kitchen", icon: UtensilsCrossed },
              { label: "Clubhouse Gym", icon: Dumbbell },
            ].map((a, i) => {
              const Icon = a.icon;
              return (
                <div
                  key={i}
                  className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-2.5 text-xs font-bold text-slate-700"
                >
                  <Icon className="w-4 h-4 text-mercury-600 flex-shrink-0" />
                  <span>{a.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      <Footer />

      <ConnectRequestModal
        isOpen={isConnectOpen}
        onClose={() => setIsConnectOpen(false)}
        listing={listing as any}
        onSuccess={() => {
          setIsConnectOpen(false);
          setIsInboxOpen(true);
        }}
      />

      <InboxChatDrawer
        isOpen={isInboxOpen}
        onClose={() => setIsInboxOpen(false)}
        initialListing={listing as any}
      />
    </div>
  );
}
