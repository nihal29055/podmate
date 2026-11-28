"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  Users,
  Building2,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  MapPin,
} from "lucide-react";

export default function CohortsPage() {
  const [cohortsList, setCohortsList] = useState([
    {
      company: "Capgemini",
      hub: "ITPL & EPIP Zone, Whitefield",
      activeMembers: 1240,
      activeRooms: 34,
      avgRent: "₹12,000/mo",
      tagline: "Largest verified tech cohort in Whitefield with campus shuttles",
      color: "from-blue-600 to-sky-600",
      topSocieties: ["Prestige Shantiniketan", "Divyasree Republic", "Brigade Cosmopolis"],
    },
    {
      company: "Amazon & AWS",
      hub: "Bagmane Constellation & ITPL",
      activeMembers: 980,
      activeRooms: 28,
      avgRent: "₹14,000/mo",
      tagline: "High density of software engineers with hybrid WFH schedules",
      color: "from-amber-600 to-orange-500",
      topSocieties: ["Total Environment", "Godrej United", "Brigade Woods"],
    },
    {
      company: "TCS (Tata Consultancy Services)",
      hub: "Vydehi & EPIP Zone, Whitefield",
      activeMembers: 1450,
      activeRooms: 42,
      avgRent: "₹11,000/mo",
      tagline: "Close proximity to TCS Think Campus & Purple Line Metro",
      color: "from-cyan-700 to-teal-600",
      topSocieties: ["Sobha Rose", "Sumadhura Silver Ripples", "Prestige Boulevard"],
    },
    {
      company: "Infosys",
      hub: "Electronic City Phase 1",
      activeMembers: 890,
      activeRooms: 26,
      avgRent: "₹9,500/mo",
      tagline: "Vibrant community right next to Infosys Gate 1 & Yellow Line",
      color: "from-indigo-600 to-blue-500",
      topSocieties: ["Ajmera Infinity", "Concorde Cuppertino", "Shriram Summit"],
    },
    {
      company: "Google & Microsoft",
      hub: "Outer Ring Road (Bellandur) & Bagmane",
      activeMembers: 640,
      activeRooms: 19,
      avgRent: "₹16,500/mo",
      tagline: "Product designers, SDEs, and researchers with flexible hours",
      color: "from-emerald-600 to-teal-500",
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
    <div className="min-h-screen bg-moon flex flex-col justify-between">
      <Navbar />

      <main className="flex-1">
        {/* Cohorts Hero */}
        <section className="bg-gradient-to-b from-mercury-50/70 via-moon to-moon py-12 border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 text-center">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-mercury-800 bg-mercury-100 px-3.5 py-1 rounded-full border border-mercury-200">
              <Users className="w-3.5 h-3.5 text-mercury-600" />
              <span>Colleague &amp; Workplace Coliving Cohorts</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight max-w-3xl mx-auto">
              Find Flatmates from Your Own Company
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Living with people who work at the same firm or tech park means shared office cab commutes, matching work hours, and instant trust. 100% verified work domains.
            </p>
          </div>
        </section>

        {/* Cohorts Grid */}
        <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cohortsList.map((cohort, i) => (
              <div
                key={i}
                className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-mercury-300 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-2xl bg-mercury-50 border border-mercury-200 text-mercury-700 flex items-center justify-center font-black text-base shadow-2xs">
                        {cohort.company.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-extrabold text-base text-slate-900 group-hover:text-mercury-700 transition-colors flex items-center gap-1">
                          <span>{cohort.company}</span>
                          <CheckCircle2 className="w-3.5 h-3.5 text-sky-600" />
                        </h3>
                        <div className="text-[11px] text-slate-400 font-medium">
                          {cohort.activeMembers} Verified Members
                        </div>
                      </div>
                    </div>

                    <span className="text-xs font-black text-mercury-700 bg-mercury-50 px-2.5 py-1 rounded-full">
                      {cohort.activeRooms} Rooms
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-normal mb-4">
                    {cohort.tagline}
                  </p>

                  <div className="space-y-2 text-xs text-slate-500 mb-4 bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Primary Hub:</span>
                      <span className="font-bold text-slate-800">{cohort.hub}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Average Rent Split:</span>
                      <span className="font-black text-mercury-700">{cohort.avgRent}</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-1.5">
                      Popular Societies:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {cohort.topSocieties.map((soc, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md"
                        >
                          {soc}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100">
                  <Link
                    href={`/search?q=${encodeURIComponent(cohort.company)}`}
                    className="w-full py-2.5 rounded-full bg-gradient-to-r from-mercury-600 to-mercury-500 text-white font-bold text-xs shadow-md shadow-mercury-500/20 hover:opacity-95 transition-all flex items-center justify-center gap-1.5"
                  >
                    <span>View {cohort.company} Rooms</span>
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
