"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, Navigation, Sparkles, Building2, ArrowRight } from "lucide-react";
import { TECH_PARKS } from "@/lib/constants/tech-parks";

interface InteractiveMapProps {
  onSelectPark?: (parkSlug: string) => void;
  selectedParkSlug?: string;
  className?: string;
}

export default function InteractiveMap({
  onSelectPark,
  selectedParkSlug,
  className = "",
}: InteractiveMapProps) {
  const [activeParkId, setActiveParkId] = useState<string>(
    selectedParkSlug || TECH_PARKS[0].id
  );

  const activePark =
    TECH_PARKS.find((p) => p.id === activeParkId || p.slug === activeParkId) ||
    TECH_PARKS[0];

  const handlePinClick = (id: string, slug: string) => {
    setActiveParkId(id);
    onSelectPark?.(slug);
  };

  return (
    <div
      className={`relative w-full rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 text-white shadow-xl ${className}`}
    >
      {/* Top Map HUD */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-slate-900/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-slate-700/60 text-xs font-semibold">
        <Navigation className="w-3.5 h-3.5 text-mercury-400 animate-pulse" />
        <span>Bengaluru Tech Park Corridors</span>
      </div>

      {/* Stylized Visual Map Vector Plane */}
      <div className="relative h-80 sm:h-96 w-full flex items-center justify-center p-6 overflow-hidden bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px]">
        {/* Decorative Grid Lines */}
        <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)] bg-[size:4rem_4rem]" />

        {/* Metro line accent */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none opacity-40"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 50 150 Q 200 80, 450 160 T 800 240"
            fill="none"
            stroke="#a855f7"
            strokeWidth="3"
            strokeDasharray="6 6"
          />
          <path
            d="M 120 40 Q 300 180, 500 260 T 900 320"
            fill="none"
            stroke="#0ea5e9"
            strokeWidth="3"
          />
        </svg>

        {/* Tech Park Interactive Pins */}
        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-2xl w-full">
          {TECH_PARKS.slice(0, 6).map((park) => {
            const isSelected = activePark.id === park.id;
            return (
              <button
                key={park.id}
                type="button"
                onClick={() => handlePinClick(park.id, park.slug)}
                className={`p-3 rounded-2xl text-left transition-all backdrop-blur-md border ${
                  isSelected
                    ? "bg-mercury-600/90 border-mercury-400 text-white shadow-lg shadow-mercury-500/25 scale-105"
                    : "bg-slate-800/80 border-slate-700/80 text-slate-300 hover:bg-slate-800 hover:border-slate-600"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-black uppercase tracking-wider opacity-80">
                    {park.area}
                  </span>
                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-black/40">
                    {park.activeListingsCount} Rooms
                  </span>
                </div>
                <div className="text-xs font-bold truncate">{park.name}</div>
                <div className="text-[11px] font-medium opacity-80 mt-1">
                  {park.avgRent}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Corridor Drawer Banner */}
      <div className="bg-slate-900/95 border-t border-slate-800 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-2xl bg-mercury-500/20 text-mercury-400 flex items-center justify-center flex-shrink-0">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-black text-white flex items-center gap-2">
              <span>{activePark.name}</span>
              <span className="text-[10px] bg-mercury-900/80 text-mercury-300 border border-mercury-700 px-2 py-0.2 rounded-full">
                {activePark.metroStation}
              </span>
            </h4>
            <div className="text-xs text-slate-400 mt-0.5">
              Major Campuses: {activePark.companies.join(", ")}
            </div>
          </div>
        </div>

        <Link
          href={`/city/bengaluru/${activePark.slug}`}
          className="px-4 py-2 rounded-full bg-gradient-to-r from-mercury-600 to-mercury-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md hover:opacity-95 transition-opacity"
        >
          <span>Explore Available Pods</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}

