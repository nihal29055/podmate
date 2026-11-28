"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  MapPin,
  Building2,
  Smile,
  Home,
} from "lucide-react";
import { TECH_PARKS } from "@/lib/constants/tech-parks";
import { LIFESTYLE_TAGS } from "@/lib/constants/lifestyle-tags";

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);

  // Form State
  const [roleType, setRoleType] = useState<"seeker" | "host">("seeker");
  const [name, setName] = useState("Rahul Verma");
  const [gender, setGender] = useState("male");
  const [techPark, setTechPark] = useState("itpl-whitefield");
  const [budget, setBudget] = useState(13000);
  const [diet, setDiet] = useState("veg");
  const [smoking, setSmoking] = useState("non-smoker");
  const [sleep, setSleep] = useState("early-bird");
  const [bio, setBio] = useState(
    "Senior Consultant at Capgemini. Clean habits, non-smoker, looking for like-minded tech roommates near ITPL."
  );

  const handleFinish = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(roleType === "seeker" ? "/seeker" : "/my-listings");
  };

  return (
    <div className="min-h-screen bg-[#09090B] bg-dot-grid bg-radial-spotlight text-zinc-100 flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl w-full mx-auto">
        {/* Top Header */}
        <div className="text-center mb-6">
          <Link href="/" className="inline-flex items-center gap-2.5 group mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F59E0B] to-[#EA580C] flex items-center justify-center text-zinc-950 font-black text-xl shadow-[0_0_20px_rgba(245,158,11,0.25)]">
              P
            </div>
            <div className="text-2xl font-extrabold text-white font-display">
              POD<span className="text-gradient-amber">MATE</span>
            </div>
          </Link>
          <div className="block">
            <span className="text-[11px] font-mono uppercase font-bold tracking-widest text-[#F59E0B] bg-[#F59E0B]/10 border border-[#F59E0B]/25 inline-block px-3.5 py-1 rounded-full mb-2">
              STEP {step} OF 3: {step === 1 ? "PROFILE BASICS" : step === 2 ? "LIFESTYLE VIBE" : "BUDGET & VERIFICATION"}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-display">
            Personalize Your Roommate Match
          </h1>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-white/[0.08] h-1.5 rounded-full overflow-hidden mb-6">
          <div
            className="bg-gradient-to-r from-[#F59E0B] to-[#EA580C] h-full transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>

        {/* Card Form */}
        <div className="bg-[#121216] p-6 sm:p-8 rounded-2xl shadow-2xl border border-white/[0.08]">
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h2 className="text-base font-extrabold text-white font-display">
                1. Basic Info &amp; Tech Hub
              </h2>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                  I am joining PodMate as a
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRoleType("seeker")}
                    className={`p-3 text-xs font-semibold rounded-xl border transition-all text-left ${
                      roleType === "seeker"
                        ? "bg-[#F59E0B]/15 text-[#FBBF24] border-[#F59E0B]"
                        : "bg-[#18181D] text-zinc-300 border-white/[0.08] hover:border-white/25"
                    }`}
                  >
                    🔍 Looking for Flat / Room
                  </button>
                  <button
                    type="button"
                    onClick={() => setRoleType("host")}
                    className={`p-3 text-xs font-semibold rounded-xl border transition-all text-left ${
                      roleType === "host"
                        ? "bg-[#F59E0B]/15 text-[#FBBF24] border-[#F59E0B]"
                        : "bg-[#18181D] text-zinc-300 border-white/[0.08] hover:border-white/25"
                    }`}
                  >
                    🏠 Have a Room to Share
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                  Your Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-white/[0.08] bg-[#18181D] font-medium text-white focus:outline-none focus:border-[#F59E0B]"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                  Gender
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {["male", "female", "other"].map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGender(g)}
                      className={`py-2.5 text-xs font-mono uppercase tracking-wider rounded-xl border transition-all ${
                        gender === g
                          ? "bg-[#F59E0B] text-zinc-950 border-[#F59E0B] font-bold"
                          : "bg-[#18181D] text-zinc-300 border-white/[0.08] hover:border-white/25"
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                  Primary Tech Hub / Workplace
                </label>
                <select
                  value={techPark}
                  onChange={(e) => setTechPark(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-white/[0.08] bg-[#18181D] font-medium text-white focus:outline-none focus:border-[#F59E0B]"
                >
                  {TECH_PARKS.map((park) => (
                    <option key={park.id} value={park.id}>
                      {park.name} ({park.area})
                    </option>
                  ))}
                </select>
              </div>

              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-full py-3 rounded-lg btn-gradient-amber text-zinc-950 font-bold text-xs font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 active:scale-95"
                >
                  <span>Continue to Lifestyle Habits</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h2 className="text-base font-extrabold text-white font-display">
                2. Habits &amp; Living Compatibility
              </h2>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                  Diet Preference
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: "veg", label: "Vegetarian Only 🥗" },
                    { id: "non-veg", label: "Non-Veg Friendly 🍗" },
                  ].map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setDiet(d.id)}
                      className={`p-3 text-xs font-semibold rounded-xl border transition-all text-left ${
                        diet === d.id
                          ? "bg-[#F59E0B]/15 text-[#FBBF24] border-[#F59E0B]"
                          : "bg-[#18181D] text-zinc-300 border-white/[0.08] hover:border-white/25"
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                  Smoking Policy
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: "non-smoker", label: "Strictly Non-Smoker 🚭" },
                    { id: "balcony", label: "Balcony Only OK 🚬" },
                  ].map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSmoking(s.id)}
                      className={`p-3 text-xs font-semibold rounded-xl border transition-all text-left ${
                        smoking === s.id
                          ? "bg-[#F59E0B]/15 text-[#FBBF24] border-[#F59E0B]"
                          : "bg-[#18181D] text-zinc-300 border-white/[0.08] hover:border-white/25"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                  Sleep Schedule
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: "early-bird", label: "Early Bird (10pm-6am) 🌅" },
                    { id: "night-owl", label: "Night Owl (Late hours) 🌙" },
                  ].map((sl) => (
                    <button
                      key={sl.id}
                      type="button"
                      onClick={() => setSleep(sl.id)}
                      className={`p-3 text-xs font-semibold rounded-xl border transition-all text-left ${
                        sleep === sl.id
                          ? "bg-[#F59E0B]/15 text-[#FBBF24] border-[#F59E0B]"
                          : "bg-[#18181D] text-zinc-300 border-white/[0.08] hover:border-white/25"
                      }`}
                    >
                      {sl.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-3 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-5 py-3 rounded-lg border border-white/[0.1] bg-[#18181D] text-zinc-300 font-mono text-xs uppercase hover:text-white"
                >
                  <ArrowLeft className="w-4 h-4 inline mr-1" /> Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="flex-1 py-3 rounded-lg btn-gradient-amber text-zinc-950 font-bold text-xs font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 active:scale-95"
                >
                  <span>Continue to Budget &amp; Bio</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h2 className="text-base font-extrabold text-white font-display">
                3. Budget &amp; Introduction
              </h2>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                    Target Monthly Budget
                  </label>
                  <span className="text-sm font-extrabold text-[#F59E0B] font-mono">
                    ₹{budget.toLocaleString()}/mo
                  </span>
                </div>
                <input
                  type="range"
                  min={8000}
                  max={30000}
                  step={500}
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="w-full accent-[#F59E0B] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono text-zinc-500 mt-1">
                  <span>₹8,000</span>
                  <span>₹15,000</span>
                  <span>₹30,000+</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                  Short Bio for Roommates
                </label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full p-3 text-xs rounded-xl border border-white/[0.08] bg-[#18181D] font-medium text-white focus:outline-none focus:border-[#F59E0B]"
                />
              </div>

              {/* Amber Boost Callout */}
              <div className="p-3.5 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/25 flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-[#F59E0B] text-zinc-950 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#FBBF24]">
                    Verified Corporate Profile Boost
                  </div>
                  <div className="text-[11px] text-zinc-300 leading-relaxed mt-0.5">
                    Your profile will display the official <b>Capgemini Verified ✓</b> badge, boosting roommate trust by 3.5x.
                  </div>
                </div>
              </div>

              <div className="pt-3 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-5 py-3 rounded-lg border border-white/[0.1] bg-[#18181D] text-zinc-300 font-mono text-xs uppercase hover:text-white"
                >
                  <ArrowLeft className="w-4 h-4 inline mr-1" /> Back
                </button>
                <button
                  type="button"
                  onClick={handleFinish}
                  className="flex-1 py-3 rounded-lg btn-gradient-amber text-zinc-950 font-bold text-xs font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 active:scale-95"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Finish &amp; Go to Dashboard</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
