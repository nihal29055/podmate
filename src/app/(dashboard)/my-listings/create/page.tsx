"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Wifi,
  Wind,
  UtensilsCrossed,
  Dumbbell,
  UploadCloud,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { TECH_PARKS } from "@/lib/constants/tech-parks";

export default function CreateListingDashboardPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [title, setTitle] = useState("Private Room in 3BHK Gated Society");
  const [rent, setRent] = useState(13500);
  const [deposit, setDeposit] = useState(30000);
  const [location, setLocation] = useState("Whitefield, Bengaluru");
  const [society, setSociety] = useState("Prestige Shantiniketan");
  const [techParkSlug, setTechParkSlug] = useState("itpl-whitefield");
  const [gender, setGender] = useState("Any / Open");
  const [toggles, setToggles] = useState({
    wifi: true,
    ac: true,
    kitchen: true,
    gym: true,
  });
  const [description, setDescription] = useState(
    "Spacious furnished master bedroom with attached washroom in a high-rise society. High speed 300Mbps Wi-Fi and daily maid included."
  );

  const handleToggle = (key: keyof typeof toggles) => {
    setToggles((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/listings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          rent,
          deposit,
          location,
          society,
          techParkSlug,
          amenities: [
            toggles.wifi ? "Wi-Fi" : "",
            toggles.ac ? "AC" : "",
            toggles.kitchen ? "Modular Kitchen" : "",
            toggles.gym ? "Gym" : "",
          ].filter(Boolean),
          preferences: [gender, "Non-smoker"],
          description,
        }),
      });

      if (res.ok) {
        router.push("/dashboard/my-listings");
      }
    } catch {
      alert("Failed to publish listing.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/dashboard/my-listings"
          className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">
            Post a Flat / Roommate Listing
          </h1>
          <p className="text-xs text-slate-500">
            Step {step} of 3: {step === 1 ? "Space & Location" : step === 2 ? "Amenities & Preferences" : "Review & Publish"}
          </p>
        </div>
      </div>

      <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
        <div
          className="bg-mercury-600 h-full transition-all duration-300"
          style={{ width: `${(step / 3) * 100}%` }}
        />
      </div>

      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5">
        {step === 1 && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Listing Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-moon-pure font-medium focus:ring-2 focus:ring-mercury-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Monthly Rent (₹)
                </label>
                <input
                  type="number"
                  value={rent}
                  onChange={(e) => setRent(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-moon-pure font-medium focus:ring-2 focus:ring-mercury-500"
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
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-moon-pure font-medium focus:ring-2 focus:ring-mercury-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Area / Locality
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-moon-pure font-medium focus:ring-2 focus:ring-mercury-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Apartment / Society Name
                </label>
                <input
                  type="text"
                  value={society}
                  onChange={(e) => setSociety(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-moon-pure font-medium focus:ring-2 focus:ring-mercury-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Nearest Tech Corridor
              </label>
              <select
                value={techParkSlug}
                onChange={(e) => setTechParkSlug(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white font-medium focus:ring-2 focus:ring-mercury-500"
              >
                {TECH_PARKS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => setStep(2)}
              className="w-full py-3 rounded-full bg-gradient-to-r from-mercury-600 to-mercury-500 text-white font-bold text-xs shadow-md shadow-mercury-500/20 hover:opacity-95 transition-all flex items-center justify-center gap-2 mt-4"
            >
              <span>Continue to Amenities &amp; Vibe</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">
                Available Amenities
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { id: "wifi" as const, label: "Wi-Fi (300Mbps)", icon: Wifi, active: toggles.wifi },
                  { id: "ac" as const, label: "Air Conditioning", icon: Wind, active: toggles.ac },
                  { id: "kitchen" as const, label: "Modular Kitchen", icon: UtensilsCrossed, active: toggles.kitchen },
                  { id: "gym" as const, label: "Clubhouse / Gym", icon: Dumbbell, active: toggles.gym },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.id}
                      onClick={() => handleToggle(item.id)}
                      className={`p-3 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                        item.active
                          ? "bg-mercury-50 text-mercury-900 border-mercury-500 shadow-xs"
                          : "bg-slate-50 text-slate-500 border-slate-200"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Icon className={`w-4 h-4 ${item.active ? "text-mercury-600" : "text-slate-400"}`} />
                        <span className="text-xs font-bold">{item.label}</span>
                      </div>
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] ${item.active ? "bg-mercury-600 text-white border-mercury-600" : "border-slate-300"}`}>
                        {item.active && "✓"}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Gender Preference
              </label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white font-medium"
              >
                <option>Any / Open</option>
                <option>Female Only</option>
                <option>Male Only</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Description &amp; House Rules
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-3 text-xs rounded-xl border border-slate-200 bg-moon-pure font-medium"
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-5 py-2.5 rounded-full border border-slate-200 text-slate-600 font-bold text-xs"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="flex-1 py-3 rounded-full bg-gradient-to-r from-mercury-600 to-mercury-500 text-white font-bold text-xs shadow-md shadow-mercury-500/20 hover:opacity-95 transition-all flex items-center justify-center gap-2"
              >
                <span>Continue to Photo Upload</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="border-2 border-dashed border-mercury-300 rounded-2xl p-6 bg-mercury-50/40 text-center flex flex-col items-center justify-center">
              <UploadCloud className="w-8 h-8 text-mercury-600 mb-2" />
              <div className="text-xs font-bold text-slate-900">
                Upload room photographs
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">
                High resolution photos of the bedroom, attached bath, and living area.
              </p>
            </div>

            {/* Sun Boost Notice */}
            <div className="p-3.5 rounded-2xl bg-sun-50 border border-sun-200 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-sun-600 flex-shrink-0 mt-0.5" />
              <div className="text-xs text-sun-900 leading-relaxed font-medium">
                <b>Sun Boost Active:</b> Because your profile is verified at{" "}
                <b>Capgemini</b>, this listing will be recommended to tech employees in ITPL &amp; Whitefield.
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-5 py-2.5 rounded-full border border-slate-200 text-slate-600 font-bold text-xs"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handlePublish}
                disabled={loading}
                className="flex-1 py-3 rounded-full bg-gradient-to-r from-mercury-600 to-mercury-500 text-white font-bold text-xs shadow-md shadow-mercury-500/25 hover:opacity-95 transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{loading ? "Publishing..." : "Publish Listing (0% Brokerage)"}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
