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
        router.push("/my-listings");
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
          href="/my-listings"
          className="p-2 rounded-lg border border-white/[0.1] bg-[#121216] hover:border-white/25 text-zinc-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight font-display">
            Post a Flat / Roommate Listing
          </h1>
          <p className="text-xs font-mono text-zinc-400 mt-0.5">
            Step {step} of 3: {step === 1 ? "Space & Location" : step === 2 ? "Amenities & Preferences" : "Review & Publish"}
          </p>
        </div>
      </div>

      <div className="w-full bg-white/[0.08] h-1.5 rounded-full overflow-hidden">
        <div
          className="bg-gradient-to-r from-[#F59E0B] to-[#EA580C] h-full transition-all duration-300"
          style={{ width: `${(step / 3) * 100}%` }}
        />
      </div>

      <div className="bg-[#121216] p-6 sm:p-8 rounded-2xl border border-white/[0.08] shadow-xl space-y-5">
        {step === 1 && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                Listing Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-white/[0.08] bg-[#18181D] text-white font-medium focus:outline-none focus:border-[#F59E0B]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                  Monthly Rent (₹)
                </label>
                <input
                  type="number"
                  value={rent}
                  onChange={(e) => setRent(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-white/[0.08] bg-[#18181D] text-white font-medium focus:outline-none focus:border-[#F59E0B]"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                  Security Deposit (₹)
                </label>
                <input
                  type="number"
                  value={deposit}
                  onChange={(e) => setDeposit(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-white/[0.08] bg-[#18181D] text-white font-medium focus:outline-none focus:border-[#F59E0B]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                  Area / Locality
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-white/[0.08] bg-[#18181D] text-white font-medium focus:outline-none focus:border-[#F59E0B]"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                  Apartment / Society Name
                </label>
                <input
                  type="text"
                  value={society}
                  onChange={(e) => setSociety(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-white/[0.08] bg-[#18181D] text-white font-medium focus:outline-none focus:border-[#F59E0B]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                Nearest Tech Corridor
              </label>
              <select
                value={techParkSlug}
                onChange={(e) => setTechParkSlug(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-white/[0.08] bg-[#18181D] text-white font-medium focus:outline-none focus:border-[#F59E0B]"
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
              className="w-full py-3 rounded-lg btn-gradient-amber text-zinc-950 font-bold text-xs font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-2 mt-4"
            >
              <span>Continue to Amenities &amp; Vibe</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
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
                      className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                        item.active
                          ? "bg-[#F59E0B]/15 text-[#FBBF24] border-[#F59E0B]"
                          : "bg-[#18181D] text-zinc-400 border-white/[0.08]"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Icon className={`w-4 h-4 ${item.active ? "text-[#F59E0B]" : "text-zinc-500"}`} />
                        <span className="text-xs font-semibold">{item.label}</span>
                      </div>
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] ${item.active ? "bg-[#F59E0B] text-zinc-950 border-[#F59E0B] font-bold" : "border-zinc-600"}`}>
                        {item.active && "✓"}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                Gender Preference
              </label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-white/[0.08] bg-[#18181D] text-white font-medium focus:outline-none focus:border-[#F59E0B]"
              >
                <option>Any / Open</option>
                <option>Female Only</option>
                <option>Male Only</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                Description &amp; House Rules
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-3 text-xs rounded-xl border border-white/[0.08] bg-[#18181D] text-white font-medium focus:outline-none focus:border-[#F59E0B]"
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-5 py-2.5 rounded-lg border border-white/[0.1] bg-[#18181D] text-zinc-300 font-mono text-xs uppercase"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="flex-1 py-3 rounded-lg btn-gradient-amber text-zinc-950 font-bold text-xs font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-2"
              >
                <span>Continue to Photo Upload</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="border-2 border-dashed border-white/[0.15] rounded-2xl p-6 bg-white/[0.02] text-center flex flex-col items-center justify-center">
              <UploadCloud className="w-8 h-8 text-[#F59E0B] mb-2" />
              <div className="text-xs font-bold text-white font-display">
                Upload room photographs
              </div>
              <p className="text-[11px] text-zinc-400 mt-0.5">
                High resolution photos of the bedroom, attached bath, and living area.
              </p>
            </div>

            {/* Amber Boost Notice */}
            <div className="p-3.5 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/25 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-[#F59E0B] flex-shrink-0 mt-0.5" />
              <div className="text-xs text-zinc-300 leading-relaxed font-medium">
                <b className="text-[#FBBF24]">Verified Boost Active:</b> Because your profile is verified at{" "}
                <b className="text-white">Capgemini</b>, this listing will be recommended to tech employees in ITPL &amp; Whitefield.
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-5 py-2.5 rounded-lg border border-white/[0.1] bg-[#18181D] text-zinc-300 font-mono text-xs uppercase"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handlePublish}
                disabled={loading}
                className="flex-1 py-3 rounded-lg btn-gradient-amber text-zinc-950 font-bold text-xs font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-2"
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
