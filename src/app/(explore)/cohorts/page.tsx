"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Users, CheckCircle2, ArrowRight, MapPin } from "lucide-react";

export default function CohortsPage() {
  const [cohortsList, setCohortsList] = useState([
    {
      company: "Capgemini",
      hub: "ITPL & EPIP Zone, Whitefield",
      activeMembers: 1240,
      activeRooms: 34,
      avgRent: "₹12,000/mo",
      tagline: "Largest verified tech cohort in Whitefield with campus shuttles",
      topSocieties: ["Prestige Shantiniketan", "Divyasree Republic", "Brigade Cosmopolis"],
    },
    {
      company: "Amazon & AWS",
      hub: "Bagmane Constellation & ITPL",
      activeMembers: 980,
      activeRooms: 28,
      avgRent: "₹14,000/mo",
      tagline: "High density of software engineers with hybrid WFH schedules",
      topSocieties: ["Total Environment", "Godrej United", "Brigade Woods"],
    },
    {
      company: "TCS (Tata Consultancy Services)",
      hub: "Vydehi & EPIP Zone, Whitefield",
      activeMembers: 1450,
      activeRooms: 42,
      avgRent: "₹11,000/mo",
      tagline: "Close proximity to TCS Think Campus & Purple Line Metro",
      topSocieties: ["Sobha Rose", "Sumadhura Silver Ripples", "Prestige Boulevard"],
    },
    {
      company: "Infosys",
      hub: "Electronic City Phase 1",
      activeMembers: 890,
      activeRooms: 26,
      avgRent: "₹9,500/mo",
      tagline: "Vibrant community right next to Infosys Gate 1 & Yellow Line",
      topSocieties: ["Ajmera Infinity", "Concorde Cuppertino", "Shriram Summit"],
    },
    {
      company: "Google & Microsoft",
      hub: "Outer Ring Road (Bellandur) & Bagmane",
      activeMembers: 640,
      activeRooms: 19,
      avgRent: "₹16,500/mo",
      tagline: "Product designers, SDEs, and researchers with flexible hours",
      topSocieties: ["Adarsh Palm Retreat", "Prestige Tech Vista", "SJR Parkway"],
    },
  ]);

  useEffect(() => {
    let isMounted = true;
    async function loadCohorts() {
      try {
        const res = await fetch("/api/cohorts");
        if (res.ok) {
          const data = await res.json();
          if (data.cohorts && isMounted) {
            setCohortsList(data.cohorts);
          }
        }
      } catch (err) {
        console.warn("Could not load dynamic cohorts:", err);
      }
    }
    loadCohorts();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 flex flex-col justify-between">
      <Navbar />

      <main className="flex-1">
        {/* Dark Cohorts Hero */}
        <section className="bg-[#09090B] bg-dot-grid bg-radial-spotlight py-16 border-b border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 text-center">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.08em] uppercase font-semibold text-[#F59E0B] bg-[#F59E0B]/10 px-3.5 py-1.5 rounded-full border border-[#F59E0B]/30">
              <Users className="w-3.5 h-3.5" />
              <span>COLLEAGUE &amp; WORKPLACE COHORTS</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-[-0.03em] leading-[1.1] max-w-3xl mx-auto font-display">
              Find Flatmates from Your{" "}
              <span className="text-gradient-amber">Own Company</span>
            </h1>

            <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto leading-relaxed font-sans">
              Living with peers at the same firm or tech park means shared office cab
              commutes, matching work hours, and instant verified trust.
            </p>
          </div>
        </section>

        {/* Cohorts Grid */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cohortsList.map((cohort, i) => (
              <div
                key={i}
                className="dark-card-surface rounded-2xl p-6 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/25 text-[#F59E0B] flex items-center justify-center font-mono font-bold text-base">
                        {cohort.company.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-extrabold text-base text-white group-hover:text-[#FBBF24] transition-colors flex items-center gap-1.5 font-display">
                          <span>{cohort.company}</span>
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#F59E0B]" />
                        </h3>
                        <div className="text-[11px] font-mono text-zinc-400">
                          {cohort.activeMembers} Verified Members
                        </div>
                      </div>
                    </div>

                    <span className="text-[11px] font-mono font-bold text-[#F59E0B] bg-[#F59E0B]/10 border border-[#F59E0B]/25 px-2.5 py-1 rounded-md">
                      {cohort.activeRooms} Rooms
                    </span>
                  </div>

                  <p className="text-xs text-zinc-400 leading-relaxed font-sans mb-4">
                    {cohort.tagline}
                  </p>

                  <div className="space-y-2 text-xs text-zinc-300 mb-4 bg-white/[0.03] p-3.5 rounded-xl border border-white/[0.06]">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase text-zinc-500">PRIMARY HUB</span>
                      <span className="font-semibold text-zinc-200 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#F59E0B]" />
                        {cohort.hub}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase text-zinc-500">AVG RENT</span>
                      <span className="font-bold text-white">{cohort.avgRent}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {cohort.topSocieties.slice(0, 2).map((soc, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-mono text-zinc-400 bg-white/[0.04] border border-white/[0.06] px-2 py-0.5 rounded"
                      >
                        {soc}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/search?q=${encodeURIComponent(cohort.company.split(" ")[0])}`}
                    className="text-xs font-mono uppercase tracking-wider text-[#F59E0B] hover:text-[#FBBF24] flex items-center gap-1 font-bold"
                  >
                    <span>EXPLORE</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
