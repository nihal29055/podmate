"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  PlusCircle,
  Eye,
  MessageSquare,
  Sparkles,
  Edit,
  Trash2,
  MapPin,
  CheckCircle2,
  Share2,
} from "lucide-react";
import { initialMockListings } from "@/lib/db/mock-store";
import { Listing } from "@/types";

export default function MyListingsPage() {
  const [myListings, setMyListings] = useState<Listing[]>(initialMockListings.slice(0, 2));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;
    async function loadUserListings() {
      try {
        setLoading(true);
        const res = await fetch("/api/listings");
        if (res.ok) {
          const data = await res.json();
          if (data.listings && isMounted) {
            setMyListings(data.listings);
          }
        }
      } catch (err) {
        console.warn("Could not load dynamic listings for dashboard:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadUserListings();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/listings/${id}`, { method: "DELETE" });
      if (res.ok) {
        setMyListings((prev) => prev.filter((l) => l.id !== id));
      }
    } catch {
      setMyListings((prev) => prev.filter((l) => l.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-display">
            My Posted Listings
          </h1>
          <p className="text-xs text-zinc-400 mt-0.5 font-sans">
            Manage your room openings and view direct inquiries from verified flatmates.
          </p>
        </div>

        <Link
          href="/my-listings/create"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg btn-gradient-amber text-zinc-950 font-bold text-xs font-mono uppercase tracking-wider transition-all self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Post a New Listing</span>
        </Link>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-[#121216] border border-white/[0.08]">
          <div className="flex items-center justify-between text-zinc-400 text-xs font-mono uppercase tracking-wider">
            <span>Listing Views</span>
            <Eye className="w-4 h-4 text-[#F59E0B]" />
          </div>
          <div className="text-2xl font-extrabold text-white font-display mt-2">342</div>
          <div className="text-[11px] font-mono text-[#F59E0B] font-semibold mt-1">
            +28% this week
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#121216] border border-white/[0.08]">
          <div className="flex items-center justify-between text-zinc-400 text-xs font-mono uppercase tracking-wider">
            <span>Connection Inquiries</span>
            <MessageSquare className="w-4 h-4 text-[#F59E0B]" />
          </div>
          <div className="text-2xl font-extrabold text-white font-display mt-2">6 Active</div>
          <div className="text-[11px] font-mono text-emerald-400 font-semibold mt-1">
            All from verified techies
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#F59E0B]/10 border border-[#F59E0B]/25">
          <div className="flex items-center justify-between text-[#F59E0B] text-xs font-mono uppercase tracking-wider font-bold">
            <span>Boost Status</span>
            <Sparkles className="w-4 h-4 text-[#F59E0B]" />
          </div>
          <div className="text-2xl font-extrabold text-white font-display mt-2">Active (3.5x)</div>
          <div className="text-[11px] font-mono text-[#FBBF24] font-semibold mt-1">
            Corporate Verified Boost
          </div>
        </div>
      </div>

      {/* Listings List */}
      <div className="space-y-4">
        <h2 className="text-sm font-mono uppercase tracking-widest font-bold text-zinc-400">
          ACTIVE SPACES
        </h2>

        {myListings.length === 0 ? (
          <div className="p-12 text-center bg-[#121216] rounded-2xl border border-white/[0.08]">
            <h3 className="text-sm font-bold text-white font-display">No active listings yet</h3>
            <p className="text-xs text-zinc-400 mt-1 mb-4">
              Have an extra room in your flat? Post it in 2 minutes.
            </p>
            <Link
              href="/my-listings/create"
              className="px-5 py-2.5 rounded-lg btn-gradient-amber text-zinc-950 font-bold text-xs font-mono uppercase"
            >
              Post a Room
            </Link>
          </div>
        ) : (
          myListings.map((item) => (
            <div
              key={item.id}
              className="p-5 rounded-2xl bg-[#121216] border border-white/[0.08] hover:border-white/20 transition-all flex flex-col md:flex-row md:items-center justify-between gap-5"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <img
                  src={item.roomImage}
                  alt={item.title}
                  className="w-full sm:w-36 h-28 rounded-xl object-cover border border-white/[0.08]"
                />
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-[#F59E0B] bg-[#F59E0B]/10 border border-[#F59E0B]/25 px-2.5 py-0.5 rounded">
                      Live &amp; Verified
                    </span>
                    <span className="text-xs font-mono text-zinc-400">
                      {item.society}
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-white font-display">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-zinc-400 font-medium">
                    <span className="text-sm font-extrabold text-white font-display">
                      ₹{item.rent.toLocaleString()}/mo
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#F59E0B]" />
                      {item.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 pt-3 md:pt-0 border-t md:border-t-0 border-white/[0.08]">
                <Link
                  href={`/listing/${item.id}`}
                  className="px-3.5 py-2 rounded-lg border border-white/[0.1] bg-[#18181D] text-xs font-mono text-zinc-200 hover:border-white/25 transition-colors"
                >
                  View Public
                </Link>
                <Link
                  href={`/my-listings/edit/${item.id}`}
                  className="p-2 rounded-lg border border-white/[0.1] bg-[#18181D] text-zinc-300 hover:text-white transition-colors"
                  title="Edit Listing"
                >
                  <Edit className="w-4 h-4" />
                </Link>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-2 rounded-lg border border-rose-500/25 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition-colors"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
