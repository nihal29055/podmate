"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { initialMockListings } from "@/lib/db/mock-store";

export default function EditListingPage() {
  const router = useRouter();
  const listing = initialMockListings[0];

  const [title, setTitle] = useState(listing.title);
  const [rent, setRent] = useState(listing.rent);
  const [deposit, setDeposit] = useState(listing.deposit);
  const [society, setSociety] = useState(listing.society);
  const [description, setDescription] = useState(listing.description);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => {
      router.push("/dashboard/my-listings");
    }, 1000);
  };

  return (
    <div className="max-w-xl mx-auto space-y-5">
      <div className="flex items-center gap-3">
        <Link
          href="/dashboard/my-listings"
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
          className="w-full py-3 rounded-full bg-gradient-to-r from-mercury-600 to-mercury-500 text-white font-bold text-xs shadow-md shadow-mercury-500/20 hover:opacity-95 transition-all flex items-center justify-center gap-2"
        >
          {saved ? (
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
