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
import { MapPin, Building2, Users, ArrowRight, Sparkles, ShieldCheck } from "lucide-react";

export default function CityExplorePage() {
  const params = useParams();
  const citySlug = (params?.citySlug as string) || "bengaluru";
  const cityName = citySlug.charAt(0).toUpperCase() + citySlug.slice(1);

  const [listings, setListings] = useState<ListingItem[]>(initialMockListings);
  const [selectedListing, setSelectedListing] = useState<ListingItem | null>(null);
  const [isInboxOpen, setIsInboxOpen] = useState(false);
  const [activeChatListing, setActiveChatListing] = useState<ListingItem | null>(null);

  useEffect(() => {
    let isMounted = true;
    async function loadCityListings() {
      try {
        const res = await fetch(`/api/listings?citySlug=${encodeURIComponent(citySlug)}`);
        if (res.ok) {
          const data = await res.json();
          if (data.listings && isMounted) {
            setListings(data.listings);
          }
        }
      } catch (err) {
        console.warn("Could not load dynamic city listings:", err);
      }
    }
    loadCityListings();
    return () => {
      isMounted = false;
    };
  }, [citySlug]);

  return (
    <div className="min-h-screen bg-moon flex flex-col justify-between">
      <Navbar onOpenInbox={() => setIsInboxOpen(true)} />

      <main className="flex-1">
        {/* City Hero */}
        <section className="bg-gradient-to-b from-mercury-50/60 via-moon to-moon py-10 border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-mercury-800 bg-mercury-100/70 px-3 py-1 rounded-full border border-mercury-200">
              <Sparkles className="w-3.5 h-3.5 text-mercury-600" />
              <span>Silicon Valley of India • 100% Verified Community</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Coliving Pods &amp; Flatmates in {cityName}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
              Explore shared apartments and verified flatmates near major tech corridors.
              0% middleman brokerage. Direct connections with working professionals.
            </p>

            {/* Tech Park Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-4">
              {TECH_PARKS.map((park) => (
                <Link
                  key={park.id}
                  href={`/city/${citySlug}/${park.slug}`}
                  className="p-5 rounded-2xl bg-white border border-slate-200/80 hover:border-mercury-400 hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-bold text-mercury-700 bg-mercury-50 px-2 py-0.5 rounded-full">
                        {park.activeListingsCount} Available Rooms
                      </span>
                      <span className="text-xs font-black text-slate-900">
                        {park.avgRent}
                      </span>
                    </div>

                    <h3 className="font-bold text-sm text-slate-900 group-hover:text-mercury-700 transition-colors">
                      {park.name}
                    </h3>
                    <div className="text-xs text-slate-500 flex items-center gap-1 mt-1 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-mercury-600 flex-shrink-0" />
                      <span>{park.area}</span>
                    </div>
                  </div>

                  <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-slate-400">
                      {park.companies.slice(0, 2).join(", ")}
                    </span>
                    <span className="text-xs font-bold text-mercury-600 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                      <span>Explore</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Live listings in this city */}
        <MainFeedSection
          listings={listings}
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
