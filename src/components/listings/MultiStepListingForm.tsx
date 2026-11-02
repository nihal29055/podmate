"use client";

import React, { useState } from "react";
import {
  Wifi,
  Wind,
  UtensilsCrossed,
  Dumbbell,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  UploadCloud,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { TECH_PARKS } from "@/lib/constants/tech-parks";
import { Listing } from "@/types";

interface MultiStepListingFormProps {
  initialData?: Partial<Listing>;
  onSuccess?: (listing: Listing) => void;
  onCancel?: () => void;
}

export default function MultiStepListingForm({
  initialData,
  onSuccess,
  onCancel,
}: MultiStepListingFormProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Form State
  const [title, setTitle] = useState(initialData?.title || "Private Bedroom in Highrise Techie Society");
  const [rent, setRent] = useState<number>(Number(initialData?.rent) || 13500);
  const [deposit, setDeposit] = useState<number>(Number(initialData?.deposit) || 30000);
  const [location, setLocation] = useState(initialData?.location || "Whitefield, Bengaluru");
  const [society, setSociety] = useState(initialData?.society || "Prestige Shantiniketan");
  const [techParkSlug, setTechParkSlug] = useState(initialData?.techParkSlug || "itpl-whitefield");
  const [roomType, setRoomType] = useState(initialData?.roomType || "private");
  const [genderPref, setGenderPref] = useState("Any / Open");
  const [dietPref, setDietPref] = useState("Flexible");
  const [description, setDescription] = useState(
    initialData?.description ||
      "Spacious furnished room with attached washroom in a prime gated community. High speed 300Mbps Wi-Fi, power backup, daily cook & maid setup available."
  );

  const [amenities, setAmenities] = useState<Record<string, boolean>>({
    "Wi-Fi": true,
    "AC": true,
    "Modular Kitchen": true,
    "Gym": true,
    "Power Backup": true,
    "Washing Machine": true,
  });

  const toggleAmenity = (name: string) => {
    setAmenities((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const selectedAmenities = Object.entries(amenities)
      .filter(([_, val]) => val)
      .map(([key]) => key);

    const payload = {
      title,
      rent,
      deposit,
      location,
      society,
      citySlug: "bengaluru",
      techParkSlug,
      roomType,
      amenities: selectedAmenities,
      preferences: [genderPref, dietPref, "Non-smoker"],
      description,
      commute: "5 mins to ITPL Tech Park & Metro",
    };

    try {
      const res = await fetch("/api/listings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to save listing");
      } else {
        onSuccess?.(data.listing);
      }
    } catch {
      setError("Network error. Could not publish listing.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-lg space-y-6">
      {/* Progress header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <span className="text-[10px] font-black uppercase tracking-wider text-mercury-700 bg-mercury-50 border border-mercury-200 px-2.5 py-0.5 rounded-full">
            Step {step} of 3
          </span>
          <h2 className="text-lg font-black text-slate-900 mt-1">
            {step === 1 && "Space Details & Pricing"}
            {step === 2 && "Amenities & Lifestyle Compatibility"}
            {step === 3 && "Photos & Summary Review"}
          </h2>
        </div>

        <div className="flex items-center gap-1.5">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`w-8 h-2 rounded-full transition-colors ${
                s <= step ? "bg-mercury-500" : "bg-slate-200"
              }`}
            />
          ))}
        </div>
      </div>

      {error && (
        <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-900">
          {error}
        </div>
      )}

      {/* STEP 1: Basic Info */}
      {step === 1 && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Listing Headline
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Sunny Balcony Master Bedroom in Gated Tech Society"
              className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-moon-pure font-medium focus:ring-2 focus:ring-mercury-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Society / Apartment Name
              </label>
              <input
                type="text"
                value={society}
                onChange={(e) => setSociety(e.target.value)}
                placeholder="e.g. Prestige Shantiniketan"
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-moon-pure font-medium"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Nearest Tech Corridor
              </label>
              <select
                value={techParkSlug}
                onChange={(e) => setTechParkSlug(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white font-medium"
              >
                {TECH_PARKS.map((p) => (
                  <option key={p.id} value={p.slug}>
                    {p.name} ({p.area})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Room Type
              </label>
              <select
                value={roomType}
                onChange={(e) => setRoomType(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white font-medium"
              >
                <option value="private">Private Room</option>
                <option value="shared">Shared Room (2 beds)</option>
                <option value="entire-flat">Entire 1BHK/2BHK</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Monthly Rent (₹)
              </label>
              <input
                type="number"
                value={rent}
                onChange={(e) => setRent(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-moon-pure font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Security Deposit (₹)
              </label>
              <input
                type="number"
                value={deposit}
                onChange={(e) => setDeposit(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-moon-pure font-bold"
              />
            </div>
          </div>

          <div className="pt-4 flex justify-between items-center">
            {onCancel ? (
              <button
                type="button"
                onClick={onCancel}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-800"
              >
                Cancel
              </button>
            ) : <span />}
            <button
              type="button"
              onClick={() => setStep(2)}
              className="px-6 py-2.5 rounded-full bg-mercury-600 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-mercury-500/20 hover:opacity-95"
            >
              <span>Next: Amenities</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: Amenities & Preferences */}
      {step === 2 && (
        <div className="space-y-5 animate-in fade-in duration-200">
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-2">
              Select Flat Amenities
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {Object.entries(amenities).map(([key, active]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => toggleAmenity(key)}
                  className={`p-3 rounded-2xl border text-left text-xs font-semibold flex items-center justify-between transition-colors ${
                    active
                      ? "bg-mercury-50 border-mercury-400 text-mercury-900 font-bold"
                      : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <span>{key}</span>
                  {active && <CheckCircle2 className="w-4 h-4 text-mercury-600" />}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Gender Preference
              </label>
              <select
                value={genderPref}
                onChange={(e) => setGenderPref(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white font-medium"
              >
                <option value="Any / Open">Any / Open to all</option>
                <option value="Female Only">Female Only (Safe Circle)</option>
                <option value="Male Only">Male Only</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Food / Diet Preference
              </label>
              <select
                value={dietPref}
                onChange={(e) => setDietPref(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white font-medium"
              >
                <option value="Flexible">Flexible / Anything goes</option>
                <option value="Vegetarian preferred">Pure Vegetarian</option>
                <option value="Non-veg okay">Non-veg Friendly</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Description &amp; House Vibes
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe flat vibe, work-from-home schedule, cleaning arrangements..."
              className="w-full p-3 text-xs rounded-xl border border-slate-200 bg-moon-pure font-medium"
            />
          </div>

          <div className="pt-4 flex justify-between items-center">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              type="button"
              onClick={() => setStep(3)}
              className="px-6 py-2.5 rounded-full bg-mercury-600 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-mercury-500/20 hover:opacity-95"
            >
              <span>Next: Review</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Review & Publish */}
      {step === 3 && (
        <form onSubmit={handleSubmit} className="space-y-5 animate-in fade-in duration-200">
          <div className="p-4 rounded-2xl bg-mercury-50/70 border border-mercury-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-mercury-900">{society}</span>
              <span className="text-sm font-black text-slate-900">₹{rent.toLocaleString()}/mo</span>
            </div>
            <div className="text-xs text-slate-600 font-medium">{title}</div>
            <div className="flex flex-wrap gap-1 text-[11px] text-slate-500">
              <span className="px-2 py-0.5 rounded-full bg-white border border-slate-200 font-bold">
                {roomType}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-white border border-slate-200">
                Deposit: ₹{deposit.toLocaleString()}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                0% Brokerage
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl border-2 border-dashed border-slate-200 text-center space-y-2">
            <UploadCloud className="w-8 h-8 text-slate-400 mx-auto" />
            <div className="text-xs font-bold text-slate-700">Photos will use high-res default sample</div>
            <p className="text-[11px] text-slate-400">
              You can upload custom room photos at any time from your dashboard.
            </p>
          </div>

          <div className="pt-4 flex justify-between items-center">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3 rounded-full bg-gradient-to-r from-mercury-600 to-mercury-500 text-white font-bold text-xs flex items-center gap-2 shadow-md shadow-mercury-500/25 hover:opacity-95 disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4" />
              <span>{loading ? "Publishing..." : "Publish Listing (Free)"}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

