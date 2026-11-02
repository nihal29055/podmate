"use client";

import React from "react";
import { ShieldCheck, ArrowRight, CheckCircle2 } from "lucide-react";

interface GetStartedProps {
  onNavigate?: (screen: string) => void;
}

export default function GetStartedScreen({ onNavigate }: GetStartedProps) {
  return (
    <div className="flex flex-col h-full bg-white text-slate-800 justify-between p-6 select-none">
      {/* Top Graphic / Illustration */}
      <div className="flex-1 flex flex-col items-center justify-center pt-4">
        {/* Playful Flatmates Illustration Card */}
        <div className="relative w-full max-w-[280px] aspect-square rounded-3xl bg-gradient-to-br from-amber-50 via-teal-50 to-sky-50 border border-teal-100 flex items-center justify-center p-6 shadow-sm mb-6">
          {/* Decorative Floating Badges */}
          <div className="absolute top-4 left-4 bg-white/95 backdrop-blur px-3 py-1.5 rounded-full shadow-sm border border-sky-100 flex items-center gap-1.5 text-xs font-semibold text-sky-700 animate-pulse">
            <span className="w-2 h-2 rounded-full bg-sky-500"></span>
            Verified Only
          </div>

          <div className="absolute top-4 right-4 bg-white/95 backdrop-blur p-2 rounded-full shadow-sm border border-emerald-100 text-emerald-600">
            <ShieldCheck className="w-4 h-4" />
          </div>

          {/* SVG Vector Roommates Illustration */}
          <svg
            viewBox="0 0 240 200"
            className="w-full h-auto drop-shadow-md"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Background blob */}
            <circle cx="120" cy="110" r="70" fill="#E0F2FE" />
            <circle cx="160" cy="90" r="45" fill="#CCFBF1" />

            {/* Flatmate 1 (Left - Orange/Coral shirt) */}
            <circle cx="75" cy="80" r="22" fill="#FDBA74" />
            <path
              d="M60 82C60 70 70 65 75 65C80 65 90 70 90 82V88H60V82Z"
              fill="#1E293B"
            />
            <path
              d="M50 145C50 120 62 105 75 105C88 105 100 120 100 145V150H50V145Z"
              fill="#FB923C"
            />

            {/* Flatmate 2 (Center - Blue shirt & Laptop) */}
            <circle cx="120" cy="65" r="24" fill="#FED7AA" />
            <path
              d="M102 67C102 52 112 47 120 47C128 47 138 52 138 67V72H102V67Z"
              fill="#0F172A"
            />
            <path
              d="M92 140C92 110 106 95 120 95C134 95 148 110 148 140V150H92V140Z"
              fill="#0284C7"
            />

            {/* Laptop in Center */}
            <rect
              x="100"
              y="120"
              width="40"
              height="26"
              rx="3"
              fill="#334155"
            />
            <rect
              x="104"
              y="124"
              width="32"
              height="18"
              rx="1.5"
              fill="#38BDF8"
            />
            <path
              d="M94 146C94 144 96 144 100 144H140C144 144 146 144 146 146L142 150H98L94 146Z"
              fill="#64748B"
            />

            {/* Flatmate 3 (Right - Yellow shirt) */}
            <circle cx="165" cy="80" r="22" fill="#FDBA74" />
            <path
              d="M150 82C150 70 160 65 165 65C170 65 180 70 180 82V88H150V82Z"
              fill="#475569"
            />
            <path
              d="M140 145C140 120 152 105 165 105C178 105 190 120 190 145V150H140V145Z"
              fill="#FBBF24"
            />

            {/* Speech bubble */}
            <rect
              x="60"
              y="20"
              width="45"
              height="24"
              rx="8"
              fill="#0D9488"
            />
            <polygon points="75,44 80,50 85,44" fill="#0D9488" />
            <circle cx="73" cy="32" r="2" fill="white" />
            <circle cx="82" cy="32" r="2" fill="white" />
            <circle cx="91" cy="32" r="2" fill="white" />
          </svg>
        </div>

        {/* Branding & Typography */}
        <div className="text-center space-y-2 mb-6">
          <div className="inline-flex items-center gap-1.5 text-3xl font-extrabold tracking-tight">
            <span className="text-sky-600">Pod</span>
            <span className="text-teal-600">Mate</span>
          </div>
          <h2 className="text-xl font-bold text-slate-800 leading-snug">
            Find your perfect housemate, hassle-free.
          </h2>
          <p className="text-xs text-slate-500 max-w-xs mx-auto">
            Coliving & verified flatmate matching for tech professionals and students.
          </p>
        </div>

        {/* Verification Highlight Box */}
        <button
          onClick={() => onNavigate?.("verify")}
          className="w-full py-3 px-4 rounded-2xl bg-teal-50 border border-teal-200 text-teal-800 hover:bg-teal-100 transition-all flex items-center justify-between group shadow-sm text-sm font-semibold mb-3"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-teal-500 text-white flex items-center justify-center shadow-sm">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="text-left">
              <div className="font-bold text-teal-950">Verify Identity</div>
              <div className="text-[11px] text-teal-700 font-normal">
                LinkedIn, Work Email, or Student ID
              </div>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-teal-600 group-hover:translate-x-1 transition-transform" />
        </button>

        <div className="flex items-center justify-center gap-1 text-[11px] text-slate-400">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
          <span>Security from the first click</span>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="pt-4">
        <button
          onClick={() => onNavigate?.("verify")}
          className="w-full py-3.5 rounded-full bg-gradient-to-r from-sky-500 to-teal-600 text-white font-bold text-base shadow-md shadow-teal-500/25 hover:opacity-95 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
        >
          <span>Get Started</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

