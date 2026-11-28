"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, ShieldCheck } from "lucide-react";

export default function AnnouncementTicker() {
  const tickerItems = [
    "⚡ BENGALURU TECH COHORT ADMISSIONS OPEN • 0% BROKERAGE DIRECT PODS",
    "VERIFIED CAPGEMINI, AMAZON, GOOGLE, MICROSOFT & TCS PROFILES",
    "WHITEFIELD • MANYATA • ORR BELLANDUR • ELECTRONIC CITY • KORAMANGALA",
    "100% VERIFIED COMMUNITY • INSTANT BROKER BAN PROTOCOL",
    "DIRECT FLATMATE MATCHING WITH 94%+ LIFESTYLE COMPATIBILITY",
  ];

  return (
    <div className="w-full h-9 bg-[#111115] border-b border-white/[0.08] flex items-center overflow-hidden relative z-50 select-none text-[12px] font-mono tracking-[0.08em] text-zinc-400">
      <div className="flex items-center px-4 bg-[#111115] z-10 border-r border-white/[0.08] h-full flex-shrink-0 text-[#F59E0B] font-semibold uppercase gap-2">
        <span className="w-2 h-2 rounded-full bg-[#F59E0B] animate-pulse"></span>
        <span className="hidden sm:inline">LIVE COHORTS</span>
      </div>

      <div className="flex-1 overflow-hidden mask-marquee-fade relative h-full flex items-center">
        <div className="animate-ticker-smooth flex items-center gap-12 whitespace-nowrap text-zinc-300">
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <div key={idx} className="flex items-center gap-4">
              <span>{item}</span>
              <span className="text-[#F59E0B]/60">✦</span>
            </div>
          ))}
        </div>
      </div>

      <Link
        href="/verify-work"
        className="hidden md:flex items-center gap-1.5 px-4 h-full bg-[#16161B] hover:bg-[#1C1C22] text-[#F59E0B] hover:text-[#FBBF24] border-l border-white/[0.08] text-[11px] font-semibold transition-colors flex-shrink-0 z-10"
      >
        <span>CLAIM PASS</span>
        <ArrowRight className="w-3 h-3" />
      </Link>
    </div>
  );
}
