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
    <div className="min-h-screen bg-[#09090B] text-zinc-100 flex flex-col justify-between">
      <Navbar onOpenInbox={() => setIsInboxOpen(true)} />

      <main className="flex-1">
        {/* City Hero */}
        <section className="bg-[#09090B] bg-dot-grid bg-radial-spotlight py-14 border-b border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono tracking-[0.08em] uppercase font-semibold text-[#F59E0B] bg-[#F59E0B]/10 px-3.5 py-1 rounded-full border border-[#F59E0B]/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>SILICON VALLEY OF INDIA • 100% VERIFIED COMMUNITY</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
              Coliving Pods &amp; Flatmates in{" "}
              <span className="text-gradient-amber">{cityName}</span>
            </h1>
            <p className="text-sm text-zinc-400 max-w-2xl leading-relaxed font-sans">
              Explore shared apartments and verified flatmates near major tech corridors.
              0% middleman brokerage. Direct connections with working professionals.
            </p>

            {/* Tech Park Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-4">
              {TECH_PARKS.map((park) => (
                <Link
                  key={park.id}
                  href={`/city/${citySlug}/${park.slug}`}
                  className="dark-card-surface p-5 rounded-2xl flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono font-bold text-[#F59E0B] bg-[#F59E0B]/10 border border-[#F59E0B]/20 px-2.5 py-0.5 rounded uppercase">
                        {park.activeListingsCount} Rooms
                      </span>
                      <span className="text-xs font-extrabold text-white font-display">
                        {park.avgRent}
                      </span>
                    </div>

                    <h3 className="font-bold text-sm text-white group-hover:text-[#FBBF24] transition-colors font-display">
                      {park.name}
                    </h3>
                    <div className="text-xs text-zinc-400 flex items-center gap-1 mt-1 font-sans">
                      <MapPin className="w-3.5 h-3.5 text-[#F59E0B] flex-shrink-0" />
                      <span>{park.area}</span>
                    </div>
                  </div>

                  <div className="pt-3 mt-3 border-t border-white/[0.08] flex items-center justify-between">
                    <span className="text-[11px] font-mono text-zinc-500">
                      {park.companies.slice(0, 2).join(", ")}
                    </span>
                    <span className="text-xs font-mono font-bold text-[#F59E0B] group-hover:translate-x-1 transition-transform flex items-center gap-1">
                      <span>EXPLORE</span>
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
