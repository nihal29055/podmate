"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { MapPin, ArrowRight, ShieldAlert } from "lucide-react";
import AnnouncementTicker from "./AnnouncementTicker";
import EditorialNavbar from "./EditorialNavbar";
import EditorialHero from "./EditorialHero";
import LogoMarqueeStrip from "./LogoMarqueeStrip";
import PortraitMentorCards from "./PortraitMentorCards";
import VideoStoryCards from "./VideoStoryCards";
import LightMetricCards from "./LightMetricCards";
import InteractiveAccordionTabs from "./InteractiveAccordionTabs";
import DarkBentoGrid from "./DarkBentoGrid";
import PerforatedTicketCard from "./PerforatedTicketCard";
import EditorialListingFeed from "./EditorialListingFeed";
import EditorialFooter from "./EditorialFooter";

import InteractiveMap from "../map/InteractiveMap";
import CostBreakdownWidget from "../listings/CostBreakdownWidget";
import { TECH_PARKS } from "@/lib/constants/tech-parks";
import RoomDetailModal, { ListingItem } from "../website/RoomDetailModal";
import PostListingModal from "../website/PostListingModal";
import VerifyIdentityModal from "../website/VerifyIdentityModal";
import InboxChatDrawer from "../website/InboxChatDrawer";
import ReportBrokerModal from "../trust/ReportBrokerModal";
import ConnectRequestModal from "../requests/ConnectRequestModal";
import { initialMockListings } from "@/lib/db/mock-store";

export default function EditorialHome() {
  const [listings, setListings] = useState<ListingItem[]>(
    initialMockListings as unknown as ListingItem[]
  );
  const [selectedListing, setSelectedListing] = useState<ListingItem | null>(null);
  const [isPostListingOpen, setIsPostListingOpen] = useState(false);
  const [isVerifyOpen, setIsVerifyOpen] = useState(false);
  const [isInboxOpen, setIsInboxOpen] = useState(false);
  const [activeChatListing, setActiveChatListing] = useState<ListingItem | null>(null);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [isConnectOpen, setIsConnectOpen] = useState(false);
  const [connectListing, setConnectListing] = useState<ListingItem | null>(null);

  // Dynamic fetch from API
  useEffect(() => {
    let isMounted = true;
    async function loadListings() {
      try {
        const res = await fetch("/api/listings");
        if (res.ok) {
          const data = await res.json();
          if (data.listings && isMounted) {
            setListings(data.listings);
          }
        }
      } catch (err) {
        console.warn("Could not load dynamic listings from API:", err);
      }
    }
    loadListings();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleSelectListing = (listing: ListingItem) => {
    setSelectedListing(listing);
  };

  const handleMessageFlatmate = (listing: ListingItem) => {
    setConnectListing(listing);
    setIsConnectOpen(true);
  };

  const handleConnectSuccess = () => {
    setIsConnectOpen(false);
    setActiveChatListing(connectListing);
    setIsInboxOpen(true);
  };

  const handleSearchHero = async (query: string, techPark: string) => {
    try {
      const params = new URLSearchParams();
      if (query.trim()) params.set("q", query.trim());
      if (techPark && techPark !== "All") params.set("techPark", techPark);

      const res = await fetch(`/api/listings?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setListings(data.listings);
      }
    } catch {
      // Local fallback
      let filtered = [...listings];
      if (query.trim()) {
        const q = query.toLowerCase();
        filtered = filtered.filter(
          (l) =>
            l.title.toLowerCase().includes(q) ||
            l.company.toLowerCase().includes(q) ||
            l.location.toLowerCase().includes(q)
        );
      }
      setListings(filtered);
    }
    document.getElementById("explore-pods")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleListingCreated = (newListing: ListingItem) => {
    setListings((prev) => [newListing, ...prev]);
    document.getElementById("explore-pods")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 flex flex-col justify-between selection:bg-[#F59E0B]/30 selection:text-[#FBBF24]">
      {/* 1. Top Announcement Ticker (36px, #111115) */}
      <AnnouncementTicker />

      {/* 2. Floating Glassmorphic Navbar (68px, backdrop-blur 16px) */}
      <EditorialNavbar
        onOpenPostListing={() => setIsPostListingOpen(true)}
        onOpenVerify={() => setIsVerifyOpen(true)}
        onOpenInbox={() => {
          setActiveChatListing(null);
          setIsInboxOpen(true);
        }}
        unreadMessagesCount={2}
      />

      <main className="flex-1 w-full">
        {/* 3. [DARK] Hero Centerpiece with 4-Column Stat Strip */}
        <EditorialHero
          onSearch={handleSearchHero}
          onOpenVerify={() => setIsVerifyOpen(true)}
          onOpenPostListing={() => setIsPostListingOpen(true)}
        />

        {/* 4. [DARK] Monochrome Logo Marquee Strip */}
        <LogoMarqueeStrip />

        {/* 5. [DARK] Portrait Mentor / Resident Flatmate Cards (3:4 ratio) */}
        <PortraitMentorCards
          listings={listings}
          onSelectListing={handleSelectListing}
          onMessageFlatmate={handleMessageFlatmate}
        />

        {/* 6. [DARK] 9:16 Vertical Video Story Cards with Snap-Scroll Carousel */}
        <VideoStoryCards />

        {/* 7. [LIGHT] Metric & Alumni Success Cards (Alabaster #F8F9FA Canvas) */}
        <LightMetricCards />

        {/* 8. [LIGHT] 4-Week Curriculum & Interactive Accordion Tabs */}
        <InteractiveAccordionTabs />

        {/* 9. [DARK] 2x2 Dark Bento Grid (Foundational Architecture) */}
        <DarkBentoGrid />

        {/* 10. [DARK] Perforated "Admit One" Ticket Card with 3D Tilt & Specular Glare */}
        <PerforatedTicketCard onClaim={() => setIsVerifyOpen(true)} />

        {/* 10b. [DARK] Bengaluru Tech Hubs Explorer (Interactive Map + Corridor Cards) */}
        <section className="py-20 bg-[#09090B] border-b border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/25 text-[#F59E0B] text-xs font-mono tracking-widest uppercase mb-3">
                  <span>TECH PARK HUBS</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
                  Find Flatmates by Office Location
                </h2>
              </div>
              <p className="text-sm text-zinc-400 max-w-sm font-sans">
                Cut your Bengaluru commute time. Live within 10 minutes of your office.
              </p>
            </div>

            <InteractiveMap onSelectPark={(slug) => handleSearchHero("", slug)} />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {TECH_PARKS.map((park) => (
                <div
                  key={park.id}
                  className="dark-card-surface p-5 rounded-2xl flex flex-col justify-between group"
                >
                  <div
                    onClick={() => handleSearchHero("", park.name)}
                    className="cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono font-bold text-[#F59E0B] bg-[#F59E0B]/10 border border-[#F59E0B]/20 px-2.5 py-0.5 rounded uppercase">
                        {park.activeListingsCount} Active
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
                    <div className="flex flex-wrap gap-1">
                      {park.companies.slice(0, 2).map((comp, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-mono text-zinc-400 bg-white/[0.04] border border-white/[0.06] px-2 py-0.5 rounded"
                        >
                          {comp}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/city/bengaluru/${park.slug}`}
                      className="text-xs font-mono font-bold text-[#F59E0B] hover:text-[#FBBF24] flex items-center gap-1"
                    >
                      <span>EXPLORE</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 11. [DARK] Dynamic Live Listing Archive & Filter Hub */}
        <EditorialListingFeed
          listings={listings}
          onSelectListing={handleSelectListing}
          onMessageFlatmate={handleMessageFlatmate}
          onOpenVerify={() => setIsVerifyOpen(true)}
        />

        {/* 12. [DARK] Transparent Cost & Brokerage Savings Calculator + Report Trigger */}
        <section className="py-16 bg-[#09090B] border-b border-white/[0.08]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <CostBreakdownWidget baseRent={12000} />

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl bg-[#121216] border border-white/[0.08]">
              <div className="text-xs text-zinc-400 font-sans text-center sm:text-left">
                Encountered a broker or agent demanding commission? Help keep PodMate 100% peer-to-peer.
              </div>
              <button
                onClick={() => setIsReportOpen(true)}
                className="px-4 py-2.5 rounded-lg border border-rose-500/30 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20 font-mono text-xs uppercase tracking-wider font-bold flex items-center gap-2 flex-shrink-0 transition-colors"
              >
                <ShieldAlert className="w-4 h-4" />
                <span>Report Suspicious Account</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* 12. Editorial Dark Footer */}
      <EditorialFooter />

      {/* Interactive Modals */}
      <RoomDetailModal
        listing={selectedListing}
        onClose={() => setSelectedListing(null)}
        onMessage={handleMessageFlatmate}
      />

      <PostListingModal
        isOpen={isPostListingOpen}
        onClose={() => setIsPostListingOpen(false)}
        onListingCreated={handleListingCreated}
      />

      <VerifyIdentityModal
        isOpen={isVerifyOpen}
        onClose={() => setIsVerifyOpen(false)}
        onVerified={(name, company) => {}}
      />

      <InboxChatDrawer
        isOpen={isInboxOpen}
        onClose={() => setIsInboxOpen(false)}
        initialListing={activeChatListing}
      />

      <ReportBrokerModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
      />

      <ConnectRequestModal
        isOpen={isConnectOpen}
        onClose={() => setIsConnectOpen(false)}
        listing={connectListing}
        onSuccess={handleConnectSuccess}
      />
    </div>
  );
}
