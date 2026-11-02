"use client";

import React from "react";
import { ShieldCheck, HeartHandshake, Sparkles } from "lucide-react";

interface FemaleOnlyToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
}

export default function FemaleOnlyToggle({
  checked,
  onChange,
  className = "",
}: FemaleOnlyToggleProps) {
  return (
    <div
      onClick={() => onChange(!checked)}
      className={`inline-flex items-center gap-3 px-3.5 py-2 rounded-2xl border cursor-pointer select-none transition-all ${
        checked
          ? "bg-rose-50 border-rose-300 text-rose-950 shadow-2xs"
          : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
      } ${className}`}
    >
      <div className="flex items-center gap-2">
        <span
          className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
            checked ? "bg-rose-500 text-white" : "bg-slate-100 text-slate-400"
          }`}
        >
          ♀
        </span>
        <div className="text-left">
          <div className="text-xs font-bold leading-tight">Female-Only Pods</div>
          <div className="text-[10px] text-slate-500 font-medium">
            Strict verified women in tech
          </div>
        </div>
      </div>

      <div
        className={`w-9 h-5 flex items-center rounded-full p-0.5 transition-colors ${
          checked ? "bg-rose-500" : "bg-slate-200"
        }`}
      >
        <div
          className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
            checked ? "translate-x-4" : "translate-x-0"
          }`}
        />
      </div>
    </div>
  );
}

