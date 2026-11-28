"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  Sparkles,
  MessageSquare,
  Wallet,
  MapPin,
  Heart,
  ShieldCheck,
  SlidersHorizontal,
  ArrowUpRight,
  CheckCircle2,
  Compass,
} from "lucide-react";
import { initialMockListings, currentUserMock } from "@/lib/db/mock-store";
import { TECH_PARKS } from "@/lib/constants/tech-parks";
import { Listing, UserProfile } from "@/types";
import ConnectRequestModal from "@/components/requests/ConnectRequestModal";

export default function SeekerDashboardPage() {
  const [listings, setListings] = useState<Listing[]>(initialMockListings);
  const [user, setUser] = useState<UserProfile>(currentUserMock);
  const [requestsCount, setRequestsCount] = useState<number>(2);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPark, setSelectedPark] = useState("all");
  const [femaleOnly, setFemaleOnly] = useState(false);

  const [connectListing, setConnectListing] = useState<Listing | null>(null);
  const [isConnectOpen, setIsConnectOpen] = useState(false);
  const [connectBanner, setConnectBanner] = useState(false);

  useEffect(() => {
    let isMounted = true;

    // Load saved IDs from localStorage
    try {
      const raw = localStorage.getItem("podmate_saved_ids");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && isMounted) setSavedIds(parsed);
      }
    } catch {}

    async function loadDashboardData() {
      try {
        const [listingsRes, profileRes, requestsRes] = await Promise.all([
          fetch("/api/listings"),
          fetch("/api/profile"),
          fetch("/api/connections/request"),
        ]);

        if (listingsRes.ok) {
          const data = await listingsRes.json();
          if (data.listings && isMounted) setListings(data.listings);
        }
        if (profileRes.ok) {
          const data = await profileRes.json();
          if (data.profile && isMounted) setUser(data.profile);
        }
        if (requestsRes.ok) {
          const data = await requestsRes.json();
          if (data.requests && isMounted) setRequestsCount(data.requests.length);
        }
      } catch (err) {
        console.warn("Seeker dashboard fetch error:", err);
      }
    }

    loadDashboardData();
    return () => {
      isMounted = false;
    };
  }, []);

  const toggleSave = (id: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem("podmate_saved_ids", JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const filteredListings = listings.filter((item) => {
    if (femaleOnly && !item.preferences?.some((p) => p.toLowerCase().includes("female"))) {
      return false;
    }
    if (selectedPark !== "all") {
      const parkMatch =
        item.techParkSlug === selectedPark ||
        item.location?.toLowerCase().includes(selectedPark.toLowerCase().split("-")[0]);
      if (!parkMatch) return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const hit =
        item.title?.toLowerCase().includes(q) ||
        item.society?.toLowerCase().includes(q) ||
        item.company?.toLowerCase().includes(q) ||
        item.location?.toLowerCase().includes(q);
      if (!hit) return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-display">
            Find Flats &amp; Roommates
          </h1>
          <p className="text-xs text-zinc-400 mt-0.5 font-sans">
            Browse verified rooms matched to your tech park, budget &amp; lifestyle.
          </p>
        </div>

        <Link
          href="/search"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg btn-gradient-amber text-zinc-950 font-bold text-xs font-mono uppercase tracking-wider transition-all self-start sm:self-auto"
        >
          <Compass className="w-4 h-4" />
          <span>Explore All Corridors</span>
        </Link>
      </div>

      {connectBanner && (
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs text-emerald-300 font-semibold flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Connection request sent! Track approval &amp; WhatsApp unlock in Requests.</span>
          </div>
          <Link href="/seeker/requests" className="font-mono text-[#F59E0B] underline text-[11px]">
            VIEW REQUESTS
          </Link>
        </div>
      )}

      {/* 3-Column Metrics Row (Mirroring Host Dashboard) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-[#121216] border border-white/[0.08]">
          <div className="flex items-center justify-between text-zinc-400 text-xs font-mono uppercase tracking-wider">
            <span>Compatible Matches</span>
            <Sparkles className="w-4 h-4 text-[#F59E0B]" />
          </div>
          <div className="text-2xl font-extrabold text-white font-display mt-2">
            {filteredListings.length} Pods
          </div>
          <div className="text-[11px] font-mono text-[#F59E0B] font-semibold mt-1">
            94%+ Lifestyle Compatibility
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#121216] border border-white/[0.08]">
          <div className="flex items-center justify-between text-zinc-400 text-xs font-mono uppercase tracking-wider">
            <span>Sent Requests</span>
            <MessageSquare className="w-4 h-4 text-[#F59E0B]" />
          </div>
          <div className="text-2xl font-extrabold text-white font-display mt-2">
            {requestsCount} Active
          </div>
          <div className="text-[11px] font-mono text-emerald-400 font-semibold mt-1">
            Direct peer-to-peer chat
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#F59E0B]/10 border border-[#F59E0B]/25">
          <div className="flex items-center justify-between text-[#F59E0B] text-xs font-mono uppercase tracking-wider font-bold">
            <span>Target Budget</span>
            <Wallet className="w-4 h-4 text-[#F59E0B]" />
          </div>
          <div className="text-2xl font-extrabold text-white font-display mt-2">
            ₹{(user.targetBudget || 13000).toLocaleString()}/mo
          </div>
          <div className="text-[11px] font-mono text-[#FBBF24] font-semibold mt-1">
            0% Brokerage Guaranteed
          </div>
        </div>
      </div>

      {/* Quick Filter Bar */}
      <div className="p-3 rounded-2xl bg-[#121216] border border-white/[0.08] grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        <div className="relative md:col-span-5">
          <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search society, company (Amazon, Capgemini)..."
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-white/[0.08] bg-[#18181D] text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#F59E0B]"
          />
        </div>

        <div className="md:col-span-4">
          <select
            value={selectedPark}
            onChange={(e) => setSelectedPark(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-xl border border-white/[0.08] bg-[#18181D] text-zinc-200 font-mono focus:outline-none focus:border-[#F59E0B]"
          >
            <option value="all">All Tech Parks (Bengaluru)</option>
            {TECH_PARKS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => setFemaleOnly(!femaleOnly)}
            className={`w-full py-2 px-3 rounded-xl text-xs font-mono uppercase tracking-wider border transition-all ${
              femaleOnly
                ? "bg-rose-500/20 text-rose-300 border-rose-500/40 font-bold"
                : "bg-[#18181D] text-zinc-400 border-white/[0.08] hover:text-white"
            }`}
          >
            ♀ Female Only
          </button>
        </div>
      </div>

      {/* Recommended Rooms List (Exact same horizontal card layout as Image 1) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-mono uppercase tracking-widest font-bold text-zinc-400">
            RECOMMENDED FLATS &amp; PODS FOR YOU
          </h2>
          <Link
            href="/onboarding"
            className="text-xs font-mono text-[#F59E0B] hover:text-[#FBBF24] flex items-center gap-1"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>EDIT PREFERENCES</span>
          </Link>
        </div>

        {filteredListings.length === 0 ? (
          <div className="p-12 text-center bg-[#121216] rounded-2xl border border-white/[0.08]">
            <h3 className="text-sm font-bold text-white font-display">
              No matching rooms found
            </h3>
            <p className="text-xs text-zinc-400 mt-1 mb-4">
              Try clearing your search or switching tech park filters.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedPark("all");
                setFemaleOnly(false);
              }}
              className="px-5 py-2.5 rounded-lg btn-gradient-amber text-zinc-950 font-bold text-xs font-mono uppercase"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredListings.map((item) => {
            const isSaved = savedIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="p-5 rounded-2xl bg-[#121216] border border-white/[0.08] hover:border-white/20 transition-all flex flex-col md:flex-row md:items-center justify-between gap-5"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <img
                    src={item.roomImage}
                    alt={item.title}
                    className="w-full sm:w-36 h-28 rounded-xl object-cover border border-white/[0.08]"
                  />
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-0.5 rounded">
                        {item.matchScore}% MATCH
                      </span>
                      <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-[#F59E0B] bg-[#F59E0B]/10 border border-[#F59E0B]/25 px-2.5 py-0.5 rounded">
                        {item.company} VERIFIED ✓
                      </span>
                      <span className="text-xs font-mono text-zinc-400">
                        {item.society}
                      </span>
                    </div>

                    <h3 className="text-base font-extrabold text-white font-display">
                      {item.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-400 font-medium">
                      <span className="text-sm font-extrabold text-white font-display">
                        ₹{item.rent.toLocaleString()}/mo
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#F59E0B]" />
                        {item.location}
                      </span>
                      <span>•</span>
                      <span className="text-zinc-300 flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#F59E0B]" />
                        Host: {item.flatmateName}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 pt-3 md:pt-0 border-t md:border-t-0 border-white/[0.08] flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleSave(item.id)}
                    className={`p-2.5 rounded-lg border transition-colors ${
                      isSaved
                        ? "border-rose-500/40 bg-rose-500/15 text-rose-400"
                        : "border-white/[0.1] bg-[#18181D] text-zinc-400 hover:text-rose-400"
                    }`}
                    title={isSaved ? "Saved" : "Save Room"}
                  >
                    <Heart className={`w-4 h-4 ${isSaved ? "fill-rose-400" : ""}`} />
                  </button>

                  <Link
                    href={`/listing/${item.id}`}
                    className="px-3.5 py-2 rounded-lg border border-white/[0.1] bg-[#18181D] text-xs font-mono text-zinc-200 hover:border-white/25 transition-colors flex items-center gap-1"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#F59E0B]" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => {
                      setConnectListing(item);
                      setIsConnectOpen(true);
                    }}
                    className="px-4 py-2 rounded-lg btn-gradient-amber text-zinc-950 font-bold text-xs font-mono uppercase tracking-wider transition-all"
                  >
                    Connect
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      <ConnectRequestModal
        isOpen={isConnectOpen}
        onClose={() => setIsConnectOpen(false)}
        listing={connectListing as any}
        onSuccess={() => {
          setIsConnectOpen(false);
          setRequestsCount((c) => c + 1);
          setConnectBanner(true);
          setTimeout(() => setConnectBanner(false), 5000);
        }}
      />
    </div>
  );
}
