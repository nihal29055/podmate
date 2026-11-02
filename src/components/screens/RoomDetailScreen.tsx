"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  Share2,
  Heart,
  MapPin,
  Wifi,
  Wind,
  Dumbbell,
  UtensilsCrossed,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Home,
  Check,
} from "lucide-react";

interface RoomDetailProps {
  onBack?: () => void;
  onMessage?: () => void;
}

export default function RoomDetailScreen({
  onBack,
  onMessage,
}: RoomDetailProps) {
  const [isSaved, setIsSaved] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const images = [
    "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
  ];

  return (
    <div className="flex flex-col h-full bg-slate-50 text-slate-800 select-none overflow-hidden justify-between">
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto pb-4">
        {/* Top Image Hero with Floating Controls */}
        <div className="relative h-64 bg-slate-900">
          <img
            src={images[activeImageIndex]}
            alt="Room"
            className="w-full h-full object-cover transition-opacity duration-300"
          />

          {/* Top Navbar Actions */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
            <button
              onClick={onBack}
              className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md text-white flex items-center justify-center hover:bg-black/60 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <button className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md text-white flex items-center justify-center hover:bg-black/60 transition-colors">
                <Share2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsSaved(!isSaved)}
                className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md text-white flex items-center justify-center hover:bg-black/60 transition-colors"
              >
                <Heart
                  className={`w-4 h-4 ${
                    isSaved ? "fill-rose-500 text-rose-500" : ""
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Image Dots Indicator */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all ${
                  activeImageIndex === idx ? "bg-white w-4" : "bg-white/50"
                }`}
              />
            ))}
          </div>

          {/* Floating Rent Badge */}
          <div className="absolute bottom-3 right-4 px-3 py-1 rounded-full bg-teal-600/90 backdrop-blur-md text-white font-extrabold text-xs shadow-md">
            ₹12,000/mo
          </div>
        </div>

        {/* Details Card */}
        <div className="p-4 space-y-4 -mt-3 bg-white rounded-t-3xl relative shadow-sm">
          {/* Header & Amenities Summary */}
          <div>
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-black text-slate-900">₹12,000/mo</h1>
              <div className="flex items-center gap-3 text-slate-500 text-xs">
                <span className="flex items-center gap-1 font-semibold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full">
                  <Wind className="w-3.5 h-3.5 text-sky-600" /> AC
                </span>
                <span className="flex items-center gap-1 font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full">
                  <Dumbbell className="w-3.5 h-3.5 text-indigo-600" /> Gym
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1 text-xs text-slate-500 mt-1 font-medium">
              <MapPin className="w-3.5 h-3.5 text-teal-600" />
              <span>Whitefield, Bengaluru (near ITPL & EPIP Zone)</span>
            </div>
          </div>

          {/* Lister Profile Card */}
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-teal-50/70 to-sky-50/50 border border-teal-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
                  alt="Priya"
                  className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-sm"
                />
                <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-sky-500 rounded-full border-2 border-white flex items-center justify-center text-white text-[8px]">
                  ✓
                </span>
              </div>
              <div>
                <div className="font-extrabold text-sm text-slate-900 flex items-center gap-1.5">
                  <span>Priya Sharma</span>
                  <span className="text-[10px] bg-sky-100 text-sky-800 px-1.5 py-0.2 rounded font-bold">
                    Capgemini ✓
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 font-medium">
                  Verified Flatmate • Non-smoker
                </div>
              </div>
            </div>
          </div>

          {/* Flat Amenities Grid */}
          <div>
            <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
              Flat Amenities
            </h2>
            <div className="grid grid-cols-4 gap-2">
              {[
                { label: "Wi-Fi", icon: Wifi, color: "text-teal-600" },
                { label: "AC", icon: Wind, color: "text-sky-600" },
                {
                  label: "Kitchen",
                  icon: UtensilsCrossed,
                  color: "text-amber-600",
                },
                { label: "Rules", icon: Home, color: "text-indigo-600" },
              ].map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-2.5 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col items-center justify-center gap-1 text-center"
                  >
                    <IconComponent className={`w-5 h-5 ${item.color}`} />
                    <span className="text-[10px] font-bold text-slate-700">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* House Rules & Description */}
          <div>
            <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-1.5">
              House Rules & Vibe
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed font-normal bg-slate-50 p-3 rounded-2xl border border-slate-100">
              Clean flat, non-smokers, pets welcome, chill flatmates and working
              professionals with similar office timings. Rent includes high-speed
              Wi-Fi, maid for daily cleaning, and maintenance.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Sticky Action Bar */}
      <div className="p-4 bg-white border-t border-slate-100 flex items-center gap-3 flex-shrink-0 shadow-lg">
        <button
          onClick={() => setIsSaved(!isSaved)}
          className={`px-4 py-3 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all ${
            isSaved
              ? "bg-rose-50 border-rose-200 text-rose-600"
              : "border-slate-200 text-slate-700 hover:border-slate-300"
          }`}
        >
          <Heart
            className={`w-4 h-4 ${
              isSaved ? "fill-rose-500 text-rose-500" : ""
            }`}
          />
          <span>{isSaved ? "Saved" : "Save"}</span>
        </button>

        <button
          onClick={onMessage}
          className="flex-1 py-3 rounded-full bg-gradient-to-r from-sky-500 to-teal-600 text-white font-bold text-xs shadow-md shadow-teal-500/25 hover:opacity-95 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5"
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Message Verified Flatmate</span>
        </button>
      </div>
    </div>
  );
}

