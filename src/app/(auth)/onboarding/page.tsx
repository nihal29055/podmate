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
    router.push("/dashboard/my-listings");
  };

  return (
    <div className="min-h-screen bg-moon flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl w-full mx-auto">
        {/* Top Header */}
        <div className="text-center mb-6">
          <Link href="/" className="inline-flex items-center gap-2 group mb-2">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-mercury-600 to-mercury-500 flex items-center justify-center text-white font-black text-xl shadow-xs">
              P
            </div>
            <div className="text-2xl font-black text-slate-800">
              <span>Pod</span>
              <span className="text-mercury-600">Mate</span>
            </div>
          </Link>
          <div className="text-xs uppercase font-extrabold tracking-wider text-mercury-700 bg-mercury-50 border border-mercury-200 inline-block px-3 py-1 rounded-full mb-1">
            Step {step} of 3: {step === 1 ? "Profile Basics" : step === 2 ? "Lifestyle Vibe" : "Budget & Verification"}
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Personalize Your Roommate Match
          </h1>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden mb-6">
          <div
            className="bg-gradient-to-r from-mercury-600 to-mercury-500 h-full transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>

        {/* Card Form */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-200/80">
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h2 className="text-base font-extrabold text-slate-900">
                1. Basic Info &amp; Tech Hub
              </h2>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Your Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-moon-pure font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-mercury-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Gender
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {["male", "female", "other"].map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGender(g)}
                      className={`py-2 text-xs font-bold rounded-xl border capitalize transition-all ${
                        gender === g
                          ? "bg-mercury-500 text-white border-mercury-500 shadow-xs"
                          : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Primary Tech Hub / Workplace
                </label>
                <select
                  value={techPark}
                  onChange={(e) => setTechPark(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-mercury-500"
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
                  className="w-full py-3 rounded-full bg-gradient-to-r from-mercury-600 to-mercury-500 text-white font-bold text-xs shadow-md shadow-mercury-500/20 hover:opacity-95 transition-all flex items-center justify-center gap-1.5 active:scale-95"
                >
                  <span>Continue to Lifestyle Habits</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h2 className="text-base font-extrabold text-slate-900">
                2. Habits &amp; Living Compatibility
              </h2>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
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
                      className={`p-2.5 text-xs font-bold rounded-xl border transition-all text-left ${
                        diet === d.id
                          ? "bg-mercury-50 text-mercury-900 border-mercury-500 shadow-xs"
                          : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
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
                      className={`p-2.5 text-xs font-bold rounded-xl border transition-all text-left ${
                        smoking === s.id
                          ? "bg-mercury-50 text-mercury-900 border-mercury-500 shadow-xs"
                          : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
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
                      className={`p-2.5 text-xs font-bold rounded-xl border transition-all text-left ${
                        sleep === sl.id
                          ? "bg-mercury-50 text-mercury-900 border-mercury-500 shadow-xs"
                          : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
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
                  className="px-5 py-3 rounded-full border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50"
                >
                  <ArrowLeft className="w-4 h-4 inline mr-1" /> Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="flex-1 py-3 rounded-full bg-gradient-to-r from-mercury-600 to-mercury-500 text-white font-bold text-xs shadow-md shadow-mercury-500/20 hover:opacity-95 transition-all flex items-center justify-center gap-1.5 active:scale-95"
                >
                  <span>Continue to Budget &amp; Bio</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h2 className="text-base font-extrabold text-slate-900">
                3. Budget &amp; Introduction
              </h2>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-slate-700">
                    Target Monthly Budget
                  </label>
                  <span className="text-xs font-black text-mercury-600">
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
                  className="w-full accent-mercury-500 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>₹8,000</span>
                  <span>₹15,000</span>
                  <span>₹30,000+</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Short Bio for Roommates
                </label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full p-3 text-xs rounded-xl border border-slate-200 bg-moon-pure font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-mercury-500"
                />
              </div>

              {/* Sun (1) Boost Callout */}
              <div className="p-3.5 rounded-2xl bg-sun-50 border border-sun-200 flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-sun-500 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-sun-900">
                    Sun Boost: Verified Corporate Profile
                  </div>
                  <div className="text-[11px] text-sun-700 leading-relaxed mt-0.5">
                    Your profile will display the official <b>Capgemini Verified ✓</b> badge, boosting roommate trust by 3.5x.
                  </div>
                </div>
              </div>

              <div className="pt-3 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-5 py-3 rounded-full border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50"
                >
                  <ArrowLeft className="w-4 h-4 inline mr-1" /> Back
                </button>
                <button
                  type="button"
                  onClick={handleFinish}
                  className="flex-1 py-3 rounded-full bg-gradient-to-r from-mercury-600 to-mercury-500 text-white font-bold text-xs shadow-md shadow-mercury-500/25 hover:opacity-95 transition-all flex items-center justify-center gap-1.5 active:scale-95"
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
