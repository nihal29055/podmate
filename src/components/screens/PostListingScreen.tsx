"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  Wifi,
  Wind,
  UtensilsCrossed,
  Dumbbell,
  ShieldCheck,
  UploadCloud,
  ChevronDown,
  Sparkles,
  Zap,
} from "lucide-react";

interface PostListingProps {
  onBack?: () => void;
  onNext?: () => void;
}

export default function PostListingScreen({
  onBack,
  onNext,
}: PostListingProps) {
  const [toggles, setToggles] = useState({
    wifi: true,
    ac: true,
    kitchen: true,
    gym: false,
  });

  const [gender, setGender] = useState("Any / Open");
  const [profession, setProfession] = useState("IT / Corporate Professional");
  const [lifestyle, setLifestyle] = useState("Non-smoker & Vegetarian friendly");

  const toggleAmenity = (key: keyof typeof toggles) => {
    setToggles((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 text-slate-800 select-none overflow-hidden justify-between">
      {/* Top Gradient Header */}
      <div className="bg-gradient-to-r from-sky-500 to-teal-500 text-white p-4 pb-6 rounded-b-[1.75rem] shadow-sm flex-shrink-0">
        <div className="flex items-center gap-3 mb-3">
          <button
            onClick={onBack}
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="font-bold text-sm tracking-wide">
            Step 2: Define Preferences
          </div>
        </div>

        {/* Progress Bar (2/3) */}
        <div className="w-full bg-white/25 h-1.5 rounded-full overflow-hidden">
          <div className="bg-white h-full w-2/3 rounded-full transition-all duration-300"></div>
        </div>
      </div>

      {/* Main Form Fields */}
      <div className="flex-1 overflow-y-auto p-4 -mt-2 space-y-4">
        {/* Step Title & Amenities Switches */}
        <div>
          <h2 className="text-sm font-extrabold text-slate-900 mb-2">
            Included Amenities
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {[
              {
                id: "wifi" as const,
                label: "Wi-Fi AC",
                icon: Wifi,
                active: toggles.wifi,
              },
              {
                id: "kitchen" as const,
                label: "Modular Kitchen",
                icon: UtensilsCrossed,
                active: toggles.kitchen,
              },
              {
                id: "ac" as const,
                label: "Room AC",
                icon: Wind,
                active: toggles.ac,
              },
              {
                id: "gym" as const,
                label: "Clubhouse / Gym",
                icon: Dumbbell,
                active: toggles.gym,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  onClick={() => toggleAmenity(item.id)}
                  className={`p-2.5 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                    item.active
                      ? "bg-white border-teal-500 shadow-sm"
                      : "bg-slate-100/70 border-slate-200 text-slate-400"
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <Icon
                      className={`w-4 h-4 ${
                        item.active ? "text-teal-600" : "text-slate-400"
                      }`}
                    />
                    <span
                      className={`text-xs font-semibold ${
                        item.active ? "text-slate-800" : "text-slate-500"
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>

                  {/* Toggle Pill */}
                  <div
                    className={`w-8 h-4 rounded-full transition-colors relative flex items-center ${
                      item.active ? "bg-teal-500" : "bg-slate-300"
                    }`}
                  >
                    <div
                      className={`w-3 h-3 rounded-full bg-white shadow-sm transition-transform ${
                        item.active ? "translate-x-4" : "translate-x-0.5"
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Flatmate Preferences Dropdowns */}
        <div className="space-y-3">
          <h2 className="text-sm font-extrabold text-slate-900">
            Roommate Preferences
          </h2>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              Gender Preference
            </label>
            <div className="relative">
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white appearance-none focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-slate-800 font-medium"
              >
                <option>Any / Open</option>
                <option>Male Only</option>
                <option>Female Only</option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              Profession
            </label>
            <div className="relative">
              <select
                value={profession}
                onChange={(e) => setProfession(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white appearance-none focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-slate-800 font-medium"
              >
                <option>IT / Corporate Professional</option>
                <option>Product & Tech Founders</option>
                <option>Student / Intern</option>
                <option>Any Verified Professional</option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              Lifestyle & Habits
            </label>
            <div className="relative">
              <select
                value={lifestyle}
                onChange={(e) => setLifestyle(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white appearance-none focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-slate-800 font-medium"
              >
                <option>Non-smoker & Vegetarian friendly</option>
                <option>Early bird / Quiet hours</option>
                <option>Night Owl / Flexible</option>
                <option>Pet Friendly</option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Photos Upload Dropzone */}
        <div>
          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
            Photos Upload
          </label>
          <div className="border-2 border-dashed border-teal-200 rounded-2xl p-4 bg-teal-50/40 hover:bg-teal-50/80 transition-colors flex flex-col items-center justify-center text-center cursor-pointer">
            <UploadCloud className="w-6 h-6 text-teal-600 mb-1" />
            <div className="text-xs font-bold text-teal-900">
              Upload room & flat photos
            </div>
            <div className="text-[10px] text-teal-600">
              Drag & drop or browse (JPG, PNG up to 10MB)
            </div>
          </div>
        </div>

        {/* Security Notice Callout 1 (Amber) */}
        <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-200/80 flex items-start gap-2.5">
          <div className="w-6 h-6 rounded-full bg-amber-500 text-white flex-shrink-0 flex items-center justify-center mt-0.5 text-xs">
            <ShieldCheck className="w-3.5 h-3.5" />
          </div>
          <div className="text-[11px] text-amber-950 leading-relaxed font-medium">
            Only verified professionals and students can see your listing. Say
            goodbye to spam and brokers!
          </div>
        </div>

        {/* Reach Boost Callout 2 (Orange/Teal) */}
        <div className="p-3 rounded-2xl bg-teal-50/70 border border-teal-200 flex items-start gap-2.5">
          <div className="w-6 h-6 rounded-full bg-teal-600 text-white flex-shrink-0 flex items-center justify-center mt-0.5">
            <Zap className="w-3.5 h-3.5" />
          </div>
          <div className="text-[11px] text-teal-950 leading-relaxed font-medium">
            Verify your work email to boost reach by <span className="font-bold">3x</span> to nearby tech park employees.
          </div>
        </div>
      </div>

      {/* Bottom Action Button */}
      <div className="p-4 bg-white border-t border-slate-100 flex-shrink-0">
        <button
          onClick={onNext}
          className="w-full py-3.5 rounded-full bg-gradient-to-r from-sky-500 to-teal-600 text-white font-bold text-xs shadow-md shadow-teal-500/20 hover:opacity-95 active:scale-[0.98] transition-all"
        >
          Next: Review & Publish Listing
        </button>
      </div>
    </div>
  );
}

