"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Sparkles, ArrowRight, ShieldCheck, Eye, Zap } from "lucide-react";

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 flex flex-col justify-between">
      <Navbar />

      <main className="flex-1">
        {/* Dark Hero */}
        <section className="bg-[#09090B] bg-dot-grid bg-radial-spotlight py-20 border-b border-white/[0.08]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.08em] uppercase font-semibold text-[#F59E0B] bg-[#F59E0B]/10 px-3.5 py-1.5 rounded-full border border-[#F59E0B]/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>OUR STORY &amp; MANIFESTO</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-[-0.03em] leading-[1.1] font-display">
              Building India&apos;s Safest,{" "}
              <span className="text-gradient-amber">0-Broker</span> Flatmate Network
            </h1>

            <p className="text-base text-zinc-400 max-w-2xl mx-auto leading-relaxed font-sans">
              PodMate was born in Whitefield, Bengaluru out of sheer frustration with pushy
              brokers, fake rental listings, and unverified roommates. Finding a home
              should be transparent, dignified, and direct.
            </p>
          </div>
        </section>

        {/* Light Section: 3 Core Pillars */}
        <section className="py-20 bg-[#F8F9FA] text-zinc-900 border-b border-[#E5E7EB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="light-card-surface rounded-2xl p-8 space-y-3">
                <div className="w-11 h-11 rounded-xl bg-[#F3F4F6] border border-[#E5E7EB] text-[#374151] flex items-center justify-center">
                  <Eye className="w-5 h-5 text-[#EA580C]" />
                </div>
                <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-500 block">
                  PILLAR 01 • TRANSPARENCY
                </span>
                <h3 className="text-lg font-extrabold text-zinc-900 font-display">
                  Serene, Transparent Living
                </h3>
                <p className="text-xs text-zinc-600 leading-relaxed font-sans">
                  No hidden lease terms, no sudden brokerage surcharges. Every cost
                  (rent, deposit, maid, Wi-Fi) is openly displayed and split evenly
                  between roommates before you move in.
                </p>
              </div>

              <div className="light-card-surface rounded-2xl p-8 space-y-3">
                <div className="w-11 h-11 rounded-xl bg-[#F3F4F6] border border-[#E5E7EB] text-[#374151] flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-[#EA580C]" />
                </div>
                <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-500 block">
                  PILLAR 02 • VERIFICATION
                </span>
                <h3 className="text-lg font-extrabold text-zinc-900 font-display">
                  Certified Identity &amp; Trust
                </h3>
                <p className="text-xs text-zinc-600 leading-relaxed font-sans">
                  Direct corporate email verification and LinkedIn identity validation.
                  Brokers and property agents are blocked completely so you only
                  interact with real working professionals and verified students.
                </p>
              </div>

              <div className="light-card-surface rounded-2xl p-8 space-y-3">
                <div className="w-11 h-11 rounded-xl bg-[#F3F4F6] border border-[#E5E7EB] text-[#374151] flex items-center justify-center">
                  <Zap className="w-5 h-5 text-[#EA580C]" />
                </div>
                <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-500 block">
                  PILLAR 03 • COMPATIBILITY
                </span>
                <h3 className="text-lg font-extrabold text-zinc-900 font-display">
                  Lifestyle &amp; Vibe Matching
                </h3>
                <p className="text-xs text-zinc-600 leading-relaxed font-sans">
                  Our 94%+ compatibility algorithm matches you with flatmates based
                  on sleep schedule, dietary habits, and shared tech park commute routes.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Dark Guarantee Banner */}
        <section className="py-16 bg-[#09090B] text-center">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-display">
              Our 100% Free Guarantee For Flatmates
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans">
              PodMate will never charge you commission or viewing fees. If any user
              claims to be an agent charging a fee, report them immediately and
              they will be banned within 15 minutes.
            </p>
            <div className="pt-3">
              <Link
                href="/safety-guidelines"
                className="btn-gradient-amber text-zinc-950 font-bold text-xs px-6 py-3 rounded-lg inline-flex items-center gap-2 transition-all"
              >
                <span>READ SAFETY &amp; ANTI-BROKER GUIDELINES</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
