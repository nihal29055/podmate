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
    <div className="min-h-screen bg-moon flex flex-col justify-between">
      <Navbar onOpenInbox={() => setIsInboxOpen(true)} />

      <main className="flex-1">
        {/* Tech Park Header */}
        <section className="bg-gradient-to-b from-mercury-50/70 via-moon to-moon py-8 border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <Link
              href={`/city/${citySlug}`}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Bengaluru Hubs</span>
            </Link>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1 text-xs font-bold text-mercury-800 bg-mercury-100 px-3 py-0.5 rounded-full mb-2">
                  <MapPin className="w-3.5 h-3.5 text-mercury-600" />
                  <span>{park.area}</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  Flatmates &amp; Rooms near {park.name}
                </h1>
                <p className="text-xs text-slate-500 mt-1">
                  Average rent: <b className="text-slate-800">{park.avgRent}</b> • {park.activeListingsCount} active tech rooms
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-2xs text-xs font-semibold text-slate-700 flex items-center gap-2">
                  <Train className="w-4 h-4 text-mercury-600" />
                  <span>{park.metroStation}</span>
                </div>
              </div>
            </div>

            {/* Companies Cluster row */}
            <div className="pt-2">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-1.5">
                Top Employer Clusters Here:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {park.companies.map((c, i) => (
                  <span
                    key={i}
                    className="text-xs font-bold text-sky-800 bg-sky-50 border border-sky-100 px-3 py-1 rounded-full flex items-center gap-1"
                  >
                    <CheckCircle2 className="w-3 h-3 text-sky-600" />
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
