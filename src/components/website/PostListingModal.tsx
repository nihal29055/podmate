"use client";

import React, { useState } from "react";
import {
  X,
  ArrowRight,
  ArrowLeft,
  Wifi,
  Wind,
  UtensilsCrossed,
  Dumbbell,
  ShieldCheck,
  UploadCloud,
  CheckCircle2,
  ChevronDown,
  Sparkles,
  Zap,
} from "lucide-react";
import { ListingItem } from "./RoomDetailModal";

interface PostListingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onListingCreated: (listing: ListingItem) => void;
}

export default function PostListingModal({
  isOpen,
  onClose,
  onListingCreated,
}: PostListingModalProps) {
  if (!isOpen) return null;

  const [step, setStep] = useState(1);

  // Form State
  const [title, setTitle] = useState("Private Room in 3BHK Gated Society");
  const [rent, setRent] = useState("₹13,500");
  const [deposit, setDeposit] = useState("₹30,000");
  const [location, setLocation] = useState("Whitefield, Bengaluru");
  const [society, setSociety] = useState("Prestige Shantiniketan");
  const [commute, setCommute] = useState("5 mins walk to ITPL");

  const [toggles, setToggles] = useState({
    wifi: true,
    ac: true,
    kitchen: true,
    gym: true,
  });

  const [gender, setGender] = useState("Any / Open");
  const [profession, setProfession] = useState("IT / Corporate Professional");
  const [lifestyle, setLifestyle] = useState("Non-smoker & Vegetarian friendly");
  const [description, setDescription] = useState(
    "Spacious furnished master bedroom with private balcony in Prestige Shantiniketan. Looking for a clean, working IT professional flatmate."
  );

  const toggleAmenity = (key: keyof typeof toggles) => {
    setToggles((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newListing: ListingItem = {
      id: Date.now().toString(),
      title,
      rent: rent.startsWith("₹") ? `${rent}/mo` : `₹${rent}/mo`,
      deposit,
      location,
      society,
      commute,
      amenities: [
        toggles.wifi ? "Wi-Fi" : "",
        toggles.ac ? "AC" : "",
        toggles.gym ? "Gym" : "",
        toggles.kitchen ? "Kitchen" : "",
      ].filter(Boolean),
      preferences: [gender, lifestyle],
      roomImage:
        "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80",
      flatmateAvatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      flatmateName: "You (Verified)",
      flatmateRole: "Lead Engineer",
      company: "Capgemini",
      verified: true,
      matchScore: 98,
      description,
    };
    onListingCreated(newListing);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-hidden shadow-2xl border border-slate-100 flex flex-col relative animate-in fade-in zoom-in-95 duration-200">
        {/* Top Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-sky-500 to-teal-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            {step > 1 && (
              <button
                onClick={() => setStep(step - 1)}
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div>
              <div className="text-xs uppercase font-bold tracking-wider text-teal-100">
                Step {step} of 3: {step === 1 ? "Room Details" : step === 2 ? "Define Preferences" : "Photos & Boost"}
              </div>
              <h2 className="text-base sm:text-lg font-black tracking-tight">
                Post a Flat / Roommate Listing
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Bar */}
        <div className="w-full bg-slate-100 h-1.5">
          <div
            className="bg-teal-500 h-full transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>

        {/* Modal Form Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <h3 className="text-sm font-extrabold text-slate-900">
                Basic Details & Location
              </h3>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Listing Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Monthly Rent (₹)
                  </label>
                  <input
                    type="text"
                    value={rent}
                    onChange={(e) => setRent(e.target.value)}
                    placeholder="₹12,000"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Security Deposit (₹)
                  </label>
                  <input
                    type="text"
                    value={deposit}
                    onChange={(e) => setDeposit(e.target.value)}
                    placeholder="₹25,000"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Area / Location
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Society Name
                  </label>
                  <input
                    type="text"
                    value={society}
                    onChange={(e) => setSociety(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Commute to Nearby Tech Park
                </label>
                <input
                  type="text"
                  value={commute}
                  onChange={(e) => setCommute(e.target.value)}
                  placeholder="e.g. 5 mins walk to ITPL, Whitefield"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <h3 className="text-sm font-extrabold text-slate-900">
                Amenities & Flatmate Preferences
              </h3>

              {/* Amenities Switch Grid (Matches the reference image) */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Included Amenities
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    {
                      id: "wifi" as const,
                      label: "High-Speed Wi-Fi",
                      icon: Wifi,
                      active: toggles.wifi,
                    },
                    {
                      id: "ac" as const,
                      label: "Room AC",
                      icon: Wind,
                      active: toggles.ac,
                    },
                    {
                      id: "kitchen" as const,
                      label: "Modular Kitchen",
                      icon: UtensilsCrossed,
                      active: toggles.kitchen,
                    },
                    {
                      id: "gym" as const,
                      label: "Gym / Clubhouse",
                      icon: Dumbbell,
                      active: toggles.gym,
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.id}
                        onClick={() => toggleAmenity(item.id)}
                        className={`p-3 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                          item.active
                            ? "bg-teal-50/60 border-teal-500 shadow-xs"
                            : "bg-slate-50 border-slate-200 text-slate-400"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <Icon
                            className={`w-4 h-4 ${
                              item.active ? "text-teal-600" : "text-slate-400"
                            }`}
                          />
                          <span
                            className={`text-xs font-bold ${
                              item.active ? "text-slate-800" : "text-slate-500"
                            }`}
                          >
                            {item.label}
                          </span>
                        </div>

                        {/* Toggle switch */}
                        <div
                          className={`w-9 h-5 rounded-full transition-colors relative flex items-center ${
                            item.active ? "bg-teal-500" : "bg-slate-300"
                          }`}
                        >
                          <div
                            className={`w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${
                              item.active
                                ? "translate-x-4.5"
                                : "translate-x-0.5"
                            }`}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Preferences Dropdowns */}
              <div className="space-y-3 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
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
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Profession
                  </label>
                  <select
                    value={profession}
                    onChange={(e) => setProfession(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white font-medium"
                  >
                    <option>IT / Corporate Professional</option>
                    <option>Tech & Startup Founders</option>
                    <option>College Student / Intern</option>
                    <option>Any Verified Professional</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Lifestyle & Habits
                  </label>
                  <select
                    value={lifestyle}
                    onChange={(e) => setLifestyle(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white font-medium"
                  >
                    <option>Non-smoker & Vegetarian friendly</option>
                    <option>Early bird & quiet vibes</option>
                    <option>Night Owl / Flexible</option>
                    <option>Pet Friendly</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <h3 className="text-sm font-extrabold text-slate-900">
                Photos & Verification
              </h3>

              {/* Photo Upload Area */}
              <div className="border-2 border-dashed border-teal-300 rounded-2xl p-6 bg-teal-50/40 hover:bg-teal-50 text-center flex flex-col items-center justify-center cursor-pointer transition-colors">
                <div className="w-12 h-12 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center mb-2">
                  <UploadCloud className="w-6 h-6" />
                </div>
                <div className="text-xs font-bold text-slate-900">
                  Upload flat & room photos
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  Drag and drop files here, or browse (JPG, PNG up to 10MB)
                </div>
              </div>

              {/* Anti-spam & Broker-free Callout from reference image */}
              <div className="p-4 rounded-2xl bg-amber-50/90 border border-amber-200 flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex-shrink-0 flex items-center justify-center mt-0.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-amber-950">
                    Spam-free & Verified Community
                  </div>
                  <div className="text-xs text-amber-900/80 leading-relaxed mt-0.5">
                    Only verified professionals and students can see your listing. Say goodbye to spam and brokers!
                  </div>
                </div>
              </div>

              {/* Reach Boost Callout */}
              <div className="p-4 rounded-2xl bg-teal-50/80 border border-teal-200 flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-teal-600 text-white flex-shrink-0 flex items-center justify-center mt-0.5">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-teal-950">
                    Verified Work Email Boost
                  </div>
                  <div className="text-xs text-teal-800 leading-relaxed mt-0.5">
                    Your listing is boosted by <span className="font-bold">3x</span> to verified employees working at Capgemini, TCS, Amazon, and nearby IT parks.
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <div className="text-xs text-slate-500 font-medium">
            {step === 1 ? "Next: Preferences" : step === 2 ? "Next: Photos" : "Ready to publish"}
          </div>

          <div className="flex items-center gap-2">
            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-sky-500 to-teal-600 text-white font-bold text-xs shadow-md shadow-teal-500/20 hover:opacity-95 transition-all flex items-center gap-1.5"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-sky-500 to-teal-600 text-white font-bold text-xs shadow-md shadow-teal-500/25 hover:opacity-95 transition-all flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Publish Listing</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

