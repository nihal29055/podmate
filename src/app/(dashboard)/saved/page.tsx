"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Heart, MapPin, Trash2, ArrowRight } from "lucide-react";
import { initialMockListings } from "@/lib/db/mock-store";
import { Listing } from "@/types";

export default function SavedRoomsPage() {
  const [savedListings, setSavedListings] = useState<Listing[]>(() => [
    initialMockListings[1],
    initialMockListings[2],
  ]);

  useEffect(() => {
    let isMounted = true;
    async function loadSavedFromStorage() {
      try {
        const rawSaved = localStorage.getItem("podmate_saved_ids");
        if (rawSaved) {
          const ids: string[] = JSON.parse(rawSaved);
          if (ids.length > 0) {
            const fetchedListings: Listing[] = [];
            for (const id of ids) {
              const res = await fetch(`/api/listings/${id}`);
              if (res.ok) {
                const data = await res.json();
                if (data.listing) fetchedListings.push(data.listing);
              }
            }
            if (fetchedListings.length > 0 && isMounted) {
              setSavedListings(fetchedListings);
            }
          }
        }
      } catch (err) {
        console.warn("Could not load dynamic saved rooms:", err);
      }
    }
    loadSavedFromStorage();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleRemove = (id: string) => {
    setSavedListings((prev) => {
      const next = prev.filter((l) => l.id !== id);
      try {
        localStorage.setItem(
          "podmate_saved_ids",
          JSON.stringify(next.map((l) => l.id))
        );
      } catch {}
      return next;
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-display">
          Saved Rooms &amp; Pods
        </h1>
        <p className="text-xs text-zinc-400 mt-0.5 font-sans">
          Listings you bookmarked for viewing and inquiry.
        </p>
      </div>

      {savedListings.length === 0 ? (
        <div className="p-12 text-center bg-[#121216] rounded-2xl border border-white/[0.08]">
          <Heart className="w-10 h-10 text-zinc-600 mx-auto mb-2" />
          <h3 className="text-sm font-bold text-white font-display">No saved listings yet</h3>
          <p className="text-xs text-zinc-400 mt-1 mb-4">
            Explore verified listings near your tech park and tap the heart icon.
          </p>
          <Link
            href="/search"
            className="px-5 py-2.5 rounded-lg btn-gradient-amber text-zinc-950 font-bold text-xs font-mono uppercase"
          >
            Explore Tech Parks
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {savedListings.map((item) => (
            <div
              key={item.id}
              className="dark-card-surface p-4 rounded-2xl flex flex-col justify-between"
            >
              <div>
                <div className="relative h-44 rounded-xl overflow-hidden mb-3 border border-white/[0.06]">
                  <img
                    src={item.roomImage}
                    alt={item.title}
                    className="w-full h-full object-cover filter grayscale contrast-[1.1]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/80 via-transparent to-transparent" />
                  <div className="absolute top-2.5 right-2.5">
                    <button
                      onClick={() => handleRemove(item.id)}
                      className="w-8 h-8 rounded-full bg-[#09090B]/80 backdrop-blur-md border border-white/15 text-rose-400 flex items-center justify-center hover:bg-rose-500 hover:text-white transition-colors"
                      title="Remove from saved"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded bg-[#09090B]/80 border border-white/10 text-[#F59E0B] text-[10px] font-mono font-bold">
                    {item.society}
                  </span>
                </div>

                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-lg font-extrabold text-white font-display">
                    ₹{item.rent.toLocaleString()}/mo
                  </span>
                  <span className="text-[10px] font-mono font-bold text-[#F59E0B] bg-[#F59E0B]/10 border border-[#F59E0B]/20 px-2 py-0.5 rounded">
                    {item.company} Verified ✓
                  </span>
                </div>

                <h3 className="text-sm font-bold text-white font-display line-clamp-1 mb-1">
                  {item.title}
                </h3>
                <div className="text-xs text-zinc-400 flex items-center gap-1 mb-3">
                  <MapPin className="w-3.5 h-3.5 text-[#F59E0B]" />
                  <span>{item.location}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between">
                <span className="text-xs font-mono text-zinc-400">
                  Host: {item.flatmateName}
                </span>
                <Link
                  href={`/listing/${item.id}`}
                  className="px-4 py-1.5 rounded-lg btn-gradient-amber text-zinc-950 text-xs font-mono font-bold uppercase flex items-center gap-1"
                >
                  <span>View</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
