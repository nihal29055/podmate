"use client";

import React, { useState } from "react";
import { Calculator, CheckCircle2, ShieldCheck, TrendingDown } from "lucide-react";

interface CostBreakdownWidgetProps {
  baseRent?: number;
  className?: string;
}

export default function CostBreakdownWidget({
  baseRent = 12000,
  className = "",
}: CostBreakdownWidgetProps) {
  const [roommates, setRoommates] = useState(3);
  const totalFlatRent = baseRent * roommates;
  const maidCookPerPerson = 2500;
  const wifiElectricityPerPerson = 1200;
  const monthlyTotal = baseRent + maidCookPerPerson + wifiElectricityPerPerson;
  const traditionalBrokerageSaved = baseRent * 1.5; // Brokers charge 1-2 months in Bangalore

  return (
    <div className={`p-6 rounded-3xl bg-gradient-to-br from-teal-50/80 via-white to-sky-50/60 border border-teal-200/80 shadow-md ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-2xl bg-teal-600 text-white flex items-center justify-center">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-slate-900">
              Interactive Cost &amp; Savings Calculator
            </h3>
            <p className="text-[11px] text-slate-500">
              See what you actually pay per month in a PodMate shared flat
            </p>
          </div>
        </div>

        <div className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-100/80 px-2.5 py-1 rounded-full">
          <TrendingDown className="w-3.5 h-3.5" />
          <span>Save ₹{traditionalBrokerageSaved.toLocaleString()} on Brokerage</span>
        </div>
      </div>

      {/* Breakdown Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
        <div className="p-3 rounded-2xl bg-white border border-slate-200 text-center">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            Your Private Room
          </div>
          <div className="text-base font-black text-slate-900 mt-1">
            ₹{baseRent.toLocaleString()}/mo
          </div>
        </div>

        <div className="p-3 rounded-2xl bg-white border border-slate-200 text-center">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            Maid &amp; Cook (Shared)
          </div>
          <div className="text-base font-black text-slate-700 mt-1">
            ₹{maidCookPerPerson.toLocaleString()}/mo
          </div>
        </div>

        <div className="p-3 rounded-2xl bg-white border border-slate-200 text-center">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            High-Speed Wi-Fi &amp; Power
          </div>
          <div className="text-base font-black text-slate-700 mt-1">
            ₹{wifiElectricityPerPerson.toLocaleString()}/mo
          </div>
        </div>

        <div className="p-3 rounded-2xl bg-teal-600 text-white text-center shadow-sm">
          <div className="text-[10px] font-bold text-teal-100 uppercase tracking-wider">
            All-Inclusive Total
          </div>
          <div className="text-base font-black text-white mt-1">
            ₹{monthlyTotal.toLocaleString()}/mo
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between text-xs text-slate-600 pt-2 border-t border-slate-100 gap-2">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>No hidden agent commissions or lock-in penalties</span>
        </div>
        <div className="text-slate-400 font-medium">
          Split evenly among {roommates} verified roommates
        </div>
      </div>
    </div>
  );
}

