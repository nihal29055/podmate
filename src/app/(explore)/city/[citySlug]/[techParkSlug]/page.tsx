"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MainFeedSection from "@/components/website/MainFeedSection";
import RoomDetailModal, { ListingItem } from "@/components/website/RoomDetailModal";
import InboxChatDrawer from "@/components/website/InboxChatDrawer";
import { TECH_PARKS } from "@/lib/constants/tech-parks";
import { initialMockListings } from "@/lib/db/mock-store";
import {
  ArrowLeft,
  MapPin,
  Building2,
  Train,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export default function TechParkListingPage() {
  const params = useParams();
  const citySlug = (params?.citySlug as string) || "bengaluru";
  const techParkSlug = (params?.techParkSlug as string) || "itpl-whitefield";

  const park =
    TECH_PARKS.find((p) => p.slug === techParkSlug) || TECH_PARKS[0];

  const [filteredListings, setFilteredListings] = useState<ListingItem[]>(() =>
    initialMockListings.filter(
      (l) => l.techParkSlug === park.slug || l.location.toLowerCase().includes(park.name.toLowerCase().split(" ")[0])
    )
  );

  useEffect(() => {
    let isMounted = true;
    async function loadCorridorListings() {
      try {
        const res = await fetch(`/api/listings?techPark=${encodeURIComponent(park.slug)}`);
        if (res.ok) {
          const data = await res.json();
          if (data.listings && isMounted) {
            setFilteredListings(data.listings);
          }
        }
      } catch (err) {
        console.warn("Could not load dynamic corridor listings:", err);
      }
    }
    loadCorridorListings();
    return () => {
      isMounted = false;
    };
  }, [park.slug]);

  const [selectedListing, setSelectedListing] = useState<ListingItem | null>(null);
  const [isInboxOpen, setIsInboxOpen] = useState(false);
  const [activeChatListing, setActiveChatListing] = useState<ListingItem | null>(null);

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 flex flex-col justify-between">
      <Navbar onOpenInbox={() => setIsInboxOpen(true)} />

      <main className="flex-1">
        {/* Tech Park Header */}
        <section className="bg-[#09090B] bg-dot-grid bg-radial-spotlight py-12 border-b border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <Link
              href={`/city/${citySlug}`}
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-zinc-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-[#F59E0B]" />
              <span>BACK TO BENGALURU HUBS</span>
            </Link>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono tracking-wider uppercase font-semibold text-[#F59E0B] bg-[#F59E0B]/10 border border-[#F59E0B]/25 px-3 py-1 rounded-full mb-3">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{park.area}</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
                  Flatmates &amp; Rooms near{" "}
                  <span className="text-gradient-amber">{park.name}</span>
                </h1>
                <p className="text-xs sm:text-sm text-zinc-400 mt-1.5 font-sans">
                  Average rent: <b className="text-white">{park.avgRent}</b> •{" "}
                  {park.activeListingsCount} active tech rooms
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="p-3.5 rounded-xl bg-[#121216] border border-white/[0.08] text-xs font-mono text-zinc-200 flex items-center gap-2">
                  <Train className="w-4 h-4 text-[#F59E0B]" />
                  <span>{park.metroStation}</span>
                </div>
              </div>
            </div>

            {/* Companies Cluster row */}
            <div className="pt-2">
              <span className="text-[10px] font-mono uppercase font-bold text-zinc-500 tracking-widest block mb-2">
                TOP EMPLOYER CLUSTERS HERE:
              </span>
              <div className="flex flex-wrap gap-2">
                {park.companies.map((c, i) => (
                  <span
                    key={i}
                    className="text-xs font-mono font-semibold text-zinc-200 bg-[#121216] border border-white/[0.08] px-3 py-1 rounded-lg flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#F59E0B]" />
                    <span>{c}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Listings in this corridor */}
        <MainFeedSection
          listings={filteredListings}
          onSelectListing={(l) => setSelectedListing(l)}
          onMessageFlatmate={(l) => {
            setActiveChatListing(l);
            setIsInboxOpen(true);
          }}
          onOpenVerify={() => {}}
        />
      </main>

      <Footer />

      <RoomDetailModal
        listing={selectedListing}
        onClose={() => setSelectedListing(null)}
        onMessage={(l) => {
          setSelectedListing(null);
          setActiveChatListing(l);
          setIsInboxOpen(true);
        }}
      />

      <InboxChatDrawer
        isOpen={isInboxOpen}
        onClose={() => setIsInboxOpen(false)}
        initialListing={activeChatListing}
      />
    </div>
  );
}
