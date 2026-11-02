"use client";

import React, { useState, useRef, useEffect } from "react";
import { Search, MapPin, Building2, Train, X } from "lucide-react";
import { TECH_PARKS } from "@/lib/constants/tech-parks";

interface TechParkSearchBoxProps {
  onSelectPark?: (parkSlug: string) => void;
  placeholder?: string;
  className?: string;
}

export default function TechParkSearchBox({
  onSelectPark,
  placeholder = "Search tech park, metro station, or corridor...",
  className = "",
}: TechParkSearchBoxProps) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const filteredParks = query.trim()
    ? TECH_PARKS.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.area.toLowerCase().includes(query.toLowerCase()) ||
          p.metroStation.toLowerCase().includes(query.toLowerCase()) ||
          p.companies.some((c) => c.toLowerCase().includes(query.toLowerCase()))
      )
    : TECH_PARKS;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (slug: string, name: string) => {
    setQuery(name);
    setIsOpen(false);
    onSelectPark?.(slug);
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          className="w-full pl-9 pr-8 py-2.5 text-xs rounded-xl border border-slate-200 bg-white font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-mercury-500 shadow-2xs"
        />
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              onSelectPark?.("all");
            }}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1.5 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 z-50 max-h-64 overflow-y-auto">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 py-1">
            Bengaluru Corridors ({filteredParks.length})
          </div>
          {filteredParks.length === 0 ? (
            <div className="px-3 py-4 text-center text-xs text-slate-400">
              No tech corridors matching &quot;{query}&quot;
            </div>
          ) : (
            filteredParks.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelect(p.slug, p.name)}
                className="w-full text-left px-3 py-2 rounded-xl text-xs hover:bg-slate-50 transition-colors flex items-center justify-between group"
              >
                <div>
                  <div className="font-bold text-slate-900 group-hover:text-mercury-700">
                    {p.name}
                  </div>
                  <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-mercury-600" />
                    <span>{p.area} • {p.metroStation}</span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0 pl-2">
                  <div className="font-bold text-slate-800 text-[11px]">{p.avgRent}</div>
                  <div className="text-[10px] text-mercury-600 font-semibold">{p.activeListingsCount} rooms</div>
                </div>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}

