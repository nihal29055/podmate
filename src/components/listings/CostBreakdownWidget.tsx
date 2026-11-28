"use client";

import React from "react";
import { Calculator, CheckCircle2, TrendingDown } from "lucide-react";

interface CostBreakdownWidgetProps {
  baseRent?: number;
  className?: string;
}

export default function CostBreakdownWidget({
  baseRent = 12000,
  className = "",
}: CostBreakdownWidgetProps) {
  const roommates = 3;
  const maidCookPerPerson = 2500;
  const wifiElectricityPerPerson = 1200;
  const monthlyTotal = baseRent + maidCookPerPerson + wifiElectricityPerPerson;
  const traditionalBrokerageSaved = baseRent * 1.5;

  return (
    <div
      className={`p-6 sm:p-8 rounded-2xl bg-[#121216] border border-white/[0.08] shadow-2xl ${className}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/25 text-[#F59E0B] flex items-center justify-center">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-white font-display">
              Interactive Cost &amp; Savings Calculator
            </h3>
            <p className="text-xs text-zinc-400 font-sans">
              See what you actually pay per month in a PodMate shared flat
            </p>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-3 py-1.5 rounded-lg self-start sm:self-auto">
          <TrendingDown className="w-3.5 h-3.5" />
          <span>SAVE ₹{traditionalBrokerageSaved.toLocaleString()} BROKERAGE</span>
        </div>
      </div>

      {/* Breakdown Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] text-center">
          <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">
            Your Private Room
          </div>
          <div className="text-lg font-extrabold text-white font-display mt-1">
            ₹{baseRent.toLocaleString()}/mo
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] text-center">
          <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">
            Maid &amp; Cook
          </div>
          <div className="text-lg font-extrabold text-zinc-200 font-display mt-1">
            ₹{maidCookPerPerson.toLocaleString()}/mo
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] text-center">
          <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">
            Wi-Fi &amp; Power
          </div>
          <div className="text-lg font-extrabold text-zinc-200 font-display mt-1">
            ₹{wifiElectricityPerPerson.toLocaleString()}/mo
          </div>
        </div>

        <div className="p-4 rounded-xl bg-gradient-to-br from-[#F59E0B] to-[#EA580C] text-zinc-950 text-center shadow-lg">
          <div className="text-[10px] font-mono font-bold text-zinc-900 uppercase tracking-wider">
            All-Inclusive Total
          </div>
          <div className="text-lg font-black text-zinc-950 font-display mt-1">
            ₹{monthlyTotal.toLocaleString()}/mo
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between text-xs text-zinc-400 pt-4 border-t border-white/[0.08] gap-2">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#F59E0B]" />
          <span>No hidden agent commissions or lock-in penalties</span>
        </div>
        <div className="text-zinc-500 font-mono text-[11px] uppercase">
          Split evenly among {roommates} verified roommates
        </div>
      </div>
    </div>
  );
}
