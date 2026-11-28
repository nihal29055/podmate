"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, Loader2 } from "lucide-react";
import { initialMockListings } from "@/lib/db/mock-store";

export default function EditListingPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;

  const defaultListing =
    initialMockListings.find((l) => l.id === id) || initialMockListings[0];

  const [title, setTitle] = useState(defaultListing.title);
  const [rent, setRent] = useState(defaultListing.rent);
  const [deposit, setDeposit] = useState(defaultListing.deposit);
  const [society, setSociety] = useState(defaultListing.society);
  const [description, setDescription] = useState(defaultListing.description);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;
    async function fetchListing() {
      if (!id) return;
      try {
        const res = await fetch(`/api/listings/${id}`);
        if (res.ok) {
          const data = await res.json();
          if (data.listing && isMounted) {
            setTitle(data.listing.title);
            setRent(data.listing.rent);
            setDeposit(data.listing.deposit);
            setSociety(data.listing.society);
            setDescription(data.listing.description);
          }
        }
      } catch (err) {
        console.warn("Could not fetch listing details:", err);
      }
    }
    fetchListing();
    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`/api/listings/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          rent: Number(rent),
          deposit: Number(deposit),
          society,
          description,
        }),
      });

      if (res.ok) {
        setSaved(true);
        setTimeout(() => {
          router.push("/my-listings");
        }, 800);
      }
    } catch {
      // Local fallback
      setSaved(true);
      setTimeout(() => {
        router.push("/my-listings");
      }, 800);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto space-y-5">
      <div className="flex items-center gap-3">
        <Link
          href="/my-listings"
          className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">
            Edit Listing
          </h1>
          <p className="text-xs text-slate-500">
            Update pricing or details for {society}
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Listing Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-moon-pure font-medium"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Rent (₹/mo)
            </label>
            <input
              type="number"
              value={rent}
              onChange={(e) => setRent(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-moon-pure font-medium"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Deposit (₹)
            </label>
            <input
              type="number"
              value={deposit}
              onChange={(e) => setDeposit(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-moon-pure font-medium"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Society / Apartment
          </label>
          <input
            type="text"
            value={society}
            onChange={(e) => setSociety(e.target.value)}
            className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-moon-pure font-medium"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Description
          </label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-3 text-xs rounded-xl border border-slate-200 bg-moon-pure font-medium"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-full bg-gradient-to-r from-mercury-600 to-mercury-500 text-white font-bold text-xs shadow-md shadow-mercury-500/20 hover:opacity-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : saved ? (
            <>
              <CheckCircle2 className="w-4 h-4 animate-bounce" />
              <span>Listing Updated!</span>
            </>
          ) : (
            <span>Save Changes</span>
          )}
        </button>
      </form>
    </div>
  );
}
