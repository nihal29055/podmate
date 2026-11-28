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
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">
          Saved Rooms &amp; Pods
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Listings you bookmarked for viewing and inquiry.
        </p>
      </div>

      {savedListings.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-3xl border border-slate-200">
          <Heart className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <h3 className="text-sm font-bold text-slate-700">No saved listings yet</h3>
          <p className="text-xs text-slate-400 mt-1 mb-4">
            Explore verified listings near your tech park and tap the heart icon.
          </p>
          <Link
            href="/search"
            className="px-5 py-2.5 rounded-full bg-mercury-600 text-white font-bold text-xs"
          >
            Explore Tech Parks
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {savedListings.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-3xl bg-white border border-slate-200/90 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="relative h-44 rounded-2xl overflow-hidden mb-3">
                  <img
                    src={item.roomImage}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2">
                    <button
                      onClick={() => handleRemove(item.id)}
                      className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm text-rose-500 flex items-center justify-center hover:bg-white transition-colors"
                      title="Remove from saved"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <span className="absolute bottom-2 left-2 px-2.5 py-0.5 rounded-md bg-black/60 text-white text-[10px] font-bold">
                    {item.society}
                  </span>
                </div>

                <div className="flex items-center justify-between mb-1">
                  <span className="text-lg font-black text-slate-900">
                    ₹{item.rent.toLocaleString()}/mo
                  </span>
                  <span className="text-[10px] font-bold text-sky-800 bg-sky-50 px-2 py-0.5 rounded-full">
                    {item.company} Verified ✓
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-800 line-clamp-1 mb-1">
                  {item.title}
                </h3>
                <div className="text-xs text-slate-500 flex items-center gap-1 mb-3">
                  <MapPin className="w-3.5 h-3.5 text-mercury-600" />
                  <span>{item.location}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">
                  Host: {item.flatmateName}
                </span>
                <Link
                  href={`/listing/${item.id}`}
                  className="px-4 py-1.5 rounded-full bg-mercury-600 text-white text-xs font-bold hover:bg-mercury-700 flex items-center gap-1"
                >
                  <span>View Details</span>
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
