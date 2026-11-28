"use client";

import React from "react";
import { TrendingUp, ShieldCheck, MapPin, Zap } from "lucide-react";

export default function LightMetricCards() {
  const alumniStories = [
    {
      name: "Rohan & Aditya",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80",
      cohort: "COHORT 2026-Q1",
      sector: "AI & FINTECH",
      company: "Google & Goldman Sachs",
      location: "Outer Ring Road, Bellandur",
      summary:
        "Matched via sleep-cycle compatibility (both late risers with hybrid office days). Rented a luxury 2BHK in Adarsh Palm Retreat directly without brokers.",
      metricHighlight: "SAVED ₹45,000 IN BROKER FEES",
      secondaryMetric: "COMMUTE CUT BY 35 MINS",
    },
    {
      name: "Pooja & Divya",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
      cohort: "COHORT 2025-WINTER",
      sector: "E-COMMERCE",
      company: "Amazon & Flipkart",
      location: "ITPL & EPIP Zone, Whitefield",
      summary:
        "Utilized the Female-Only Pod verification circle. Both work on AWS / Cloud backend with identical commute shuttles from Prestige Shantiniketan.",
      metricHighlight: "100% VERIFIED WORK EMAIL MATCH",
      secondaryMetric: "48-HOUR MOVE-IN SPEED",
    },
    {
      name: "Vikram & Sameer",
      avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=200&q=80",
      cohort: "COHORT 2026-SPRING",
      sector: "DEV TOOLS & SAAS",
      company: "Postman & Capgemini",
      location: "Manyata Tech Park, Hebbal",
      summary:
        "Bonded over quiet-study hours, weekend cycling, and clean kitchen hygiene rules. Replaced a shady PG with a spacious gated society flat.",
      metricHighlight: "₹38,000 RENT REDUCTION PER HEAD",
      secondaryMetric: "5-MIN COMMUTE TO WORK",
    },
  ];

  return (
    <section className="py-24 bg-[#F8F9FA] border-b border-[#E5E7EB] text-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3F4F6] border border-[#E5E7EB] text-[#374151] text-xs font-mono tracking-widest uppercase mb-3 font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#EA580C]"></span>
              <span>PEER PROFILES &amp; CASE METRICS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight font-display">
              Verified Tech Matches Across Bengaluru
            </h2>
          </div>
          <p className="text-sm text-zinc-600 max-w-md font-sans">
            Real roommates sharing their rent savings, commute reduction, and
            living experience inside Bangalore&apos;s leading tech societies.
          </p>
        </div>

        {/* 3 Light Metric Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {alumniStories.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-[#E5E7EB] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Top Row: Avatar + Monospace Tag + Sector Pill */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="w-11 h-11 rounded-full object-cover border-2 border-[#E5E7EB]"
                    />
                    <div>
                      <h3 className="font-bold text-sm text-zinc-900 flex items-center gap-1 font-display">
                        <span>{item.name}</span>
                        <ShieldCheck className="w-3.5 h-3.5 text-[#EA580C]" />
                      </h3>
                      <span className="text-[10px] font-mono font-medium text-zinc-500 uppercase tracking-wider block">
                        {item.cohort}
                      </span>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded-md bg-[#F3F4F6] text-[#374151] text-[10px] font-mono font-semibold tracking-wider uppercase border border-[#E5E7EB]">
                    {item.sector}
                  </span>
                </div>

                {/* Company & Society Line */}
                <div className="mb-4">
                  <div className="text-xs font-semibold text-zinc-800">
                    {item.company}
                  </div>
                  <div className="text-xs text-zinc-500 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-[#EA580C]" />
                    <span>{item.location}</span>
                  </div>
                </div>

                {/* Concise Body Summary */}
                <p className="text-xs text-zinc-600 leading-relaxed font-sans mb-6">
                  {item.summary}
                </p>
              </div>

              {/* Bottom Metric Highlight Strip (1px Dashed Divider) */}
              <div className="pt-4 border-t border-dashed border-[#E5E7EB]">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-[#EA580C] font-mono font-bold tracking-tight">
                    <Zap className="w-3.5 h-3.5" />
                    <span>{item.metricHighlight}</span>
                  </div>
                </div>
                <div className="text-[11px] font-mono text-zinc-500 mt-1 uppercase tracking-wider">
                  {item.secondaryMetric}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
