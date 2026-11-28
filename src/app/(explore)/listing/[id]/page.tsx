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
    <div className="min-h-screen bg-[#09090B] text-zinc-100 flex flex-col justify-between">
      <Navbar onOpenInbox={() => setIsInboxOpen(true)} />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 w-full space-y-8">
        {/* Back Link */}
        <Link
          href="/search"
          className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-zinc-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4 text-[#F59E0B]" />
          <span>BACK TO ALL LISTINGS</span>
        </Link>

        {/* Gallery */}
        <div className="space-y-3">
          <div className="relative h-80 sm:h-96 rounded-2xl overflow-hidden bg-[#121216] border border-white/[0.08] shadow-2xl">
            <img
              src={images[activeImageIndex]}
              alt={listing.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute top-4 right-4 flex items-center gap-2">
              <button
                onClick={() => setIsSaved(!isSaved)}
                className={`p-2.5 rounded-full backdrop-blur-md border transition-colors ${
                  isSaved
                    ? "bg-rose-500 border-rose-400 text-white"
                    : "bg-[#09090B]/70 border-white/15 text-white hover:bg-[#09090B]"
                }`}
              >
                <Heart className={`w-4 h-4 ${isSaved ? "fill-white" : ""}`} />
              </button>
            </div>
            <div className="absolute bottom-4 left-4 px-4 py-1.5 rounded-lg bg-[#09090B]/80 backdrop-blur-md border border-white/10 text-white text-xs font-mono flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>{listing.society}</span>
            </div>
            <div className="absolute bottom-4 right-4 px-5 py-2 rounded-lg btn-gradient-amber text-zinc-950 text-lg font-extrabold font-display shadow-lg">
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
                    ? "border-[#F59E0B] scale-105"
                    : "border-white/[0.08] opacity-60 hover:opacity-100"
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Title & Info */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono uppercase tracking-wider font-bold text-[#F59E0B] bg-[#F59E0B]/10 border border-[#F59E0B]/25 px-3 py-0.5 rounded-full">
              VERIFIED LISTING
            </span>
            <span className="text-[11px] font-mono font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
              {listing.matchScore}% MATCH
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
            {listing.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-400">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#F59E0B]" />
              {listing.location}
            </span>
            <span className="flex items-center gap-1.5 text-zinc-200 font-mono bg-[#121216] border border-white/[0.08] px-3 py-1 rounded-lg">
              <Car className="w-3.5 h-3.5 text-[#F59E0B]" />
              5 mins to ITPL Tech Park
            </span>
          </div>
        </div>

        {/* Lister Profile Card */}
        <div className="p-6 rounded-2xl bg-[#121216] border border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={listing.flatmateAvatar}
                alt={listing.flatmateName}
                className="w-16 h-16 rounded-full object-cover border-2 border-white/20 filter grayscale contrast-[1.1]"
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-[#F59E0B] text-zinc-950 rounded-full border-2 border-[#121216] flex items-center justify-center text-[9px] font-black">
                ✓
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-base font-extrabold text-white font-display">
                  {listing.flatmateName}
                </span>
                <span className="text-[11px] font-mono bg-[#F59E0B]/10 text-[#F59E0B] border border-[#F59E0B]/25 font-bold px-2.5 py-0.5 rounded flex items-center gap-1">
                  <Briefcase className="w-3 h-3" />
                  {listing.company} Verified ✓
                </span>
              </div>
              <div className="text-xs text-zinc-400 font-sans mt-1">
                {listing.flatmateRole} • Non-smoker • Vegetarian friendly
              </div>
            </div>
          </div>

          <button
            onClick={() => setIsConnectOpen(true)}
            className="w-full sm:w-auto px-6 py-3 rounded-lg btn-gradient-amber text-zinc-950 font-bold text-xs uppercase tracking-wider font-mono transition-all flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Connect &amp; Unlock WhatsApp</span>
          </button>
        </div>

        {/* Cost Breakdown */}
        <div className="p-6 rounded-2xl bg-[#121216] border border-white/[0.08] space-y-4">
          <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-400">
            Transparent Cost Breakdown (0% Brokerage)
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <div className="text-[10px] font-mono uppercase text-zinc-500">Monthly Rent</div>
              <div className="text-base font-extrabold text-white font-display mt-1">
                ₹{listing.rent.toLocaleString()}/mo
              </div>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <div className="text-[10px] font-mono uppercase text-zinc-500">Security Deposit</div>
              <div className="text-base font-extrabold text-white font-display mt-1">
                ₹{listing.deposit.toLocaleString()}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <div className="text-[10px] font-mono uppercase text-zinc-500">Maintenance</div>
              <div className="text-base font-extrabold text-emerald-400 font-display mt-1">
                Included
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/25">
              <div className="text-[10px] font-mono uppercase text-[#F59E0B]">Brokerage Fee</div>
              <div className="text-base font-extrabold text-[#FBBF24] font-display mt-1">
                ₹0 (Zero)
              </div>
            </div>
          </div>
        </div>

        {/* Amenities Grid */}
        <div className="p-6 rounded-2xl bg-[#121216] border border-white/[0.08] space-y-4">
          <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-400">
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
                  className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center gap-2.5 text-xs font-semibold text-zinc-200"
                >
                  <Icon className="w-4 h-4 text-[#F59E0B] flex-shrink-0" />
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
