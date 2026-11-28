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
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            My Posted Listings
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage your room openings and view direct inquiries from verified flatmates.
          </p>
        </div>

        <Link
          href="/my-listings/create"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-mercury-600 to-mercury-500 text-white font-bold text-xs shadow-md shadow-mercury-500/20 hover:opacity-95 transition-all self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Post a New Listing</span>
        </Link>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-3xl bg-white border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold">
            <span>Listing Views</span>
            <Eye className="w-4 h-4 text-mercury-600" />
          </div>
          <div className="text-2xl font-black text-slate-900 mt-2">342</div>
          <div className="text-[11px] text-mercury-600 font-bold mt-1">
            +28% this week
          </div>
        </div>

        <div className="p-4 rounded-3xl bg-white border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold">
            <span>Connection Inquiries</span>
            <MessageSquare className="w-4 h-4 text-sky-600" />
          </div>
          <div className="text-2xl font-black text-slate-900 mt-2">6 Active</div>
          <div className="text-[11px] text-sky-600 font-bold mt-1">
            All from verified techies
          </div>
        </div>

        <div className="p-4 rounded-3xl bg-sun-50 border border-sun-200 shadow-2xs">
          <div className="flex items-center justify-between text-sun-700 text-xs font-semibold">
            <span>Sun Boost Status</span>
            <Sparkles className="w-4 h-4 text-sun-600" />
          </div>
          <div className="text-2xl font-black text-sun-900 mt-2">Active (3.5x)</div>
          <div className="text-[11px] text-sun-700 font-bold mt-1">
            Capgemini Verified Boost
          </div>
        </div>
      </div>

      {/* Listings List */}
      <div className="space-y-4">
        <h2 className="text-base font-extrabold text-slate-900">
          Active Space in Whitefield
        </h2>

        {myListings.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-3xl border border-slate-200">
            <h3 className="text-sm font-bold text-slate-700">No active listings yet</h3>
            <p className="text-xs text-slate-400 mt-1 mb-4">
              Have an extra room in your flat? Post it in 2 minutes.
            </p>
            <Link
              href="/my-listings/create"
              className="px-5 py-2.5 rounded-full bg-mercury-600 text-white font-bold text-xs"
            >
              Post a Room
            </Link>
          </div>
        ) : (
          myListings.map((item) => (
            <div
              key={item.id}
              className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-5"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <img
                  src={item.roomImage}
                  alt={item.title}
                  className="w-full sm:w-36 h-28 rounded-2xl object-cover shadow-xs"
                />
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-mercury-700 bg-mercury-50 border border-mercury-200 px-2 py-0.5 rounded-full">
                      Live &amp; Verified
                    </span>
                    <span className="text-xs font-bold text-slate-400">
                      {item.society}
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-slate-500 font-medium">
                    <span className="text-sm font-black text-slate-900">
                      ₹{item.rent.toLocaleString()}/mo
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-mercury-600" />
                      {item.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100">
                <Link
                  href={`/listing/${item.id}`}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  View Public
                </Link>
                <Link
                  href={`/my-listings/edit/${item.id}`}
                  className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
                  title="Edit Listing"
                >
                  <Edit className="w-4 h-4" />
                </Link>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 transition-colors"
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
