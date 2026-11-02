"use client";

import React, { useState } from "react";
import {
  Search,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Filter,
  Users,
  Building2,
  Lock,
} from "lucide-react";

interface HeroSectionProps {
  onSearch: (query: string, city: string, budget: string) => void;
  onOpenVerify: () => void;
  onOpenPostListing: () => void;
}

export default function HeroSection({
  onSearch,
  onOpenVerify,
  onOpenPostListing,
}: HeroSectionProps) {
  const [city, setCity] = useState("Whitefield, Bengaluru");
  const [budget, setBudget] = useState("Under ₹15k");
  const [keyword, setKeyword] = useState("");

  const handleSearchClick = () => {
    onSearch(keyword, city, budget);
  };

  const corporatePartners = [
    { name: "Capgemini", count: "1,240+ Flatmates" },
    { name: "Amazon", count: "980+ Flatmates" },
    { name: "TCS", count: "1,450+ Flatmates" },
    { name: "Infosys", count: "890+ Flatmates" },
    { name: "Google", count: "420+ Flatmates" },
    { name: "Microsoft", count: "380+ Flatmates" },
  ];

  return (
    <div className="relative bg-gradient-to-b from-sky-50/70 via-teal-50/40 to-white pt-8 pb-14 border-b border-slate-100 overflow-hidden">
      {/* Decorative gradient orbs in background */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-sky-200/40 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-10 right-1/4 w-96 h-96 bg-teal-200/35 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-100/70 text-teal-800 text-xs font-bold border border-teal-200">
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            <span>Bengaluru&apos;s #1 Verified Flatmate Network</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100/70 text-sky-800 text-xs font-bold border border-sky-200">
            <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
            <span>0% Brokerage • 100% Direct Match</span>
          </div>
        </div>

        {/* Hero Headlines */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-8">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight">
            Find Your Ideal Flatmate &amp; Pod in{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-600 via-teal-600 to-emerald-600">
              Bengaluru
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Connect directly with verified working professionals &amp; students.
            Search by tech park, split rent seamlessly, and live with people you
            actually vibe with.
          </p>
        </div>

        {/* Main Search & Filter Console (Desktop & Mobile) */}
        <div className="max-w-4xl mx-auto bg-white p-3 sm:p-4 rounded-3xl shadow-xl shadow-teal-900/5 border border-slate-200/90 mb-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Tech Park Location Selector */}
            <div className="px-3.5 py-2.5 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col justify-center">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-teal-600" /> Location / Tech Park
              </label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="bg-transparent text-xs font-bold text-slate-800 focus:outline-none cursor-pointer"
              >
                <option>Whitefield, Bengaluru</option>
                <option>ITPL &amp; EPIP Zone</option>
                <option>Manyata Tech Park, Hebbal</option>
                <option>Outer Ring Road, Bellandur</option>
                <option>Electronic City Phase 1</option>
                <option>Koramangala &amp; HSR</option>
              </select>
            </div>

            {/* Budget Range */}
            <div className="px-3.5 py-2.5 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col justify-center">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">
                Target Budget / Rent
              </label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="bg-transparent text-xs font-bold text-slate-800 focus:outline-none cursor-pointer"
              >
                <option>Under ₹12k / month</option>
                <option>₹12k - ₹16k / month</option>
                <option>₹16k - ₹22k / month</option>
                <option>Any Budget</option>
              </select>
            </div>

            {/* Keyword / Company & CTA */}
            <div className="flex items-center gap-2">
              <div className="flex-1 px-3.5 py-2 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col justify-center">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">
                  Search Room or Company
                </label>
                <input
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="e.g. Capgemini, AC room"
                  className="bg-transparent text-xs font-semibold text-slate-800 focus:outline-none placeholder:text-slate-400"
                />
              </div>

              <button
                onClick={handleSearchClick}
                className="h-full px-5 py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-teal-600 text-white font-bold text-xs shadow-md shadow-teal-500/25 hover:opacity-95 transition-all flex items-center justify-center gap-1.5 flex-shrink-0"
              >
                <Search className="w-4 h-4" />
                <span className="hidden sm:inline">Search</span>
              </button>
            </div>
          </div>
        </div>

        {/* Corporate Verified Cohort Pills */}
        <div className="text-center space-y-3">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Verified Flatmates Working At
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {corporatePartners.map((corp, i) => (
              <div
                key={i}
                className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200/80 shadow-2xs text-xs font-bold text-slate-700 flex items-center gap-1.5 hover:border-teal-300 transition-colors"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-600" />
                <span>{corp.name}</span>
                <span className="text-[10px] text-slate-400 font-normal">
                  ({corp.count})
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

