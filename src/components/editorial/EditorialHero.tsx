"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  ArrowRight,
  Search,
  Sparkles,
  Users,
  Compass,
  CheckCircle,
} from "lucide-react";

interface EditorialHeroProps {
  onSearch?: (query: string, techPark: string) => void;
  onOpenVerify?: () => void;
  onOpenPostListing?: () => void;
}

export default function EditorialHero({
  onSearch,
  onOpenVerify,
  onOpenPostListing,
}: EditorialHeroProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedHub, setSelectedHub] = useState("All");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(searchQuery, selectedHub);
  };

  const statItems = [
    { value: "4,800+", label: "VERIFIED TECH FLATS", sub: "100% Work ID Vetted" },
    { value: "₹0", label: "BROKERAGE PAID", sub: "Direct Roommate Match" },
    { value: "94%", label: "LIFESTYLE MATCH RATE", sub: "Sleep & Commute Synced" },
    { value: "8 HUBS", label: "BENGALURU CORRIDORS", sub: "ITPL • ORR • E-City" },
  ];

  return (
    <section className="relative overflow-hidden bg-[#09090B] bg-dot-grid bg-radial-spotlight pt-16 pb-20 sm:pt-24 sm:pb-28 border-b border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
        {/* Eyebrow Pill Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-[#F59E0B] text-xs font-mono tracking-[0.08em] uppercase mb-8 shadow-[0_0_20px_rgba(245,158,11,0.15)] animate-in fade-in slide-in-from-bottom-2 duration-500">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] animate-ping" />
          <span>INDIAN CO-LIVING REIMAGINED • ZERO BROKERAGE</span>
        </div>

        {/* Oversized 2-Line Display H1 */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-[-0.03em] leading-[1.08] text-white max-w-4xl font-display mb-6">
          Find Your Tribe &amp; Co-Rent With{" "}
          <span className="text-gradient-amber inline-block">
            Verified Tech Peers
          </span>{" "}
          in Bengaluru.
        </h1>

        {/* Constrained Subtitle */}
        <p className="text-base sm:text-lg text-zinc-400 max-w-[620px] leading-[1.6] font-sans mb-10">
          Direct peer-to-peer flatmate matchmaking for engineers, founders, and creators.
          Eliminate brokers, skip security deposits, and sync on lifestyle.
        </p>

        {/* Dual Button Row */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-14 w-full sm:w-auto">
          <a
            href="#explore-pods"
            className="w-full sm:w-auto btn-gradient-amber text-zinc-950 font-bold text-sm px-8 py-3.5 rounded-lg flex items-center justify-center gap-2 transition-all active:scale-[0.98] shadow-lg"
          >
            <span>EXPLORE ACTIVE PODS</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <button
            onClick={onOpenVerify}
            className="w-full sm:w-auto px-6 py-3.5 rounded-lg bg-[#121216]/80 backdrop-blur-md border border-white/[0.12] hover:border-white/30 text-zinc-200 hover:text-white text-sm font-semibold transition-all flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-4 h-4 text-[#F59E0B]" />
            <span>VERIFY WORK ID (FREE)</span>
          </button>
        </div>

        {/* Quick Search Bar */}
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-2xl bg-[#121216] border border-white/[0.08] p-2 rounded-xl flex flex-col sm:flex-row items-center gap-2 shadow-2xl mb-16"
        >
          <div className="flex items-center gap-2 px-3 flex-1 w-full">
            <Search className="w-4 h-4 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by company (Amazon, Capgemini) or society..."
              className="bg-transparent text-sm text-zinc-200 placeholder:text-zinc-500 focus:outline-none w-full py-1.5"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <select
              value={selectedHub}
              onChange={(e) => setSelectedHub(e.target.value)}
              className="bg-[#18181D] text-xs font-mono text-zinc-300 border border-white/[0.08] rounded-lg px-3 py-2.5 focus:outline-none w-full sm:w-auto cursor-pointer"
            >
              <option value="All">All Tech Parks</option>
              <option value="Whitefield">ITPL Whitefield</option>
              <option value="Manyata">Manyata Hebbal</option>
              <option value="Bellandur">ORR Bellandur</option>
              <option value="Electronic City">Electronic City</option>
            </select>

            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-[#F59E0B] hover:bg-[#FBBF24] text-zinc-950 font-bold text-xs uppercase tracking-wider flex-shrink-0 transition-colors"
            >
              MATCH
            </button>
          </div>
        </form>

        {/* 4-Column Horizontal Divider Stat Strip */}
        <div className="w-full max-w-4xl border-t border-white/[0.08] pt-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
          {statItems.map((stat, i) => (
            <div
              key={i}
              className={`flex flex-col ${
                i !== 0 ? "md:border-l md:border-white/[0.08] md:pl-6" : ""
              }`}
            >
              <span className="text-2xl sm:text-3xl font-extrabold text-white font-display tracking-tight">
                {stat.value}
              </span>
              <span className="text-[11px] font-mono text-[#F59E0B] tracking-[0.08em] uppercase mt-1">
                {stat.label}
              </span>
              <span className="text-xs text-zinc-400 mt-0.5">{stat.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
