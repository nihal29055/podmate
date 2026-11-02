"use client";

import React from "react";
import { Sparkles, Check, HeartHandshake } from "lucide-react";

interface LifestyleMatchMeterProps {
  score?: number;
  factors?: string[];
  className?: string;
}

export default function LifestyleMatchMeter({
  score = 94,
  factors = ["Non-smoker", "Similar WFH hours", "Vegetarian-friendly", "Direct Tech Park Commute"],
  className = "",
}: LifestyleMatchMeterProps) {
  const getBadgeColor = () => {
    if (score >= 90) return "text-emerald-700 bg-emerald-50 border-emerald-200";
    if (score >= 75) return "text-teal-700 bg-teal-50 border-teal-200";
    return "text-amber-700 bg-amber-50 border-amber-200";
  };

  return (
    <div className={`p-4 rounded-2xl bg-white border border-slate-100 shadow-xs ${className}`}>
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xs">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-black text-slate-900">
              Lifestyle Match Score
            </div>
            <div className="text-[10px] text-slate-500">
              Calculated from habits &amp; tech park commute
            </div>
          </div>
        </div>

        <div className={`px-2.5 py-1 rounded-full border text-xs font-black ${getBadgeColor()}`}>
          {score}% Compatibility
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-3">
        <div
          className="bg-gradient-to-r from-teal-500 to-emerald-500 h-full rounded-full transition-all duration-500"
          style={{ width: `${score}%` }}
        />
      </div>

      {/* Factors chips */}
      <div className="grid grid-cols-2 gap-1.5">
        {factors.map((f, i) => (
          <div
            key={i}
            className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-700 bg-slate-50 px-2 py-1 rounded-lg"
          >
            <Check className="w-3 h-3 text-emerald-600 flex-shrink-0" />
            <span className="truncate">{f}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

