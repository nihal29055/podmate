"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  Mail,
  GraduationCap,
  AlertTriangle,
  Lock,
} from "lucide-react";

interface VerifyProfileProps {
  onBack?: () => void;
  onNext?: () => void;
}

export default function VerifyProfileScreen({
  onBack,
  onNext,
}: VerifyProfileProps) {
  const [activeTab, setActiveTab] = useState<"linkedin" | "work" | "student">(
    "linkedin"
  );
  const [name, setName] = useState("Rahul Verma");
  const [email, setEmail] = useState("rahul.verma@capgemini.com");

  return (
    <div className="flex flex-col h-full bg-slate-50 text-slate-800 justify-between select-none">
      {/* Top Gradient Header */}
      <div className="bg-gradient-to-r from-sky-500 to-teal-500 text-white p-5 pb-7 rounded-b-[2rem] shadow-sm relative">
        <div className="flex items-center gap-3 mb-3">
          <button
            onClick={onBack}
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="font-semibold text-sm tracking-wide">
            Step 1 of 3: Identity
          </div>
        </div>

        {/* Progress Bar (1/3) */}
        <div className="w-full bg-white/25 h-1.5 rounded-full overflow-hidden">
          <div className="bg-white h-full w-1/3 rounded-full transition-all duration-300"></div>
        </div>
      </div>

      {/* Main Form Body */}
      <div className="flex-1 -mt-3 p-5 flex flex-col justify-between space-y-4">
        <div className="space-y-4">
          <h2 className="text-lg font-extrabold text-slate-900 tracking-tight">
            Link your identity:
          </h2>

          {/* Identity Source Tab Selector */}
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => setActiveTab("linkedin")}
              className={`py-2 px-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all ${
                activeTab === "linkedin"
                  ? "bg-sky-500 text-white border-sky-500 shadow-sm"
                  : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
              }`}
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28" />
              </svg>
              <span>LinkedIn</span>
            </button>

            <button
              onClick={() => setActiveTab("work")}
              className={`py-2 px-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all ${
                activeTab === "work"
                  ? "bg-teal-600 text-white border-teal-600 shadow-sm"
                  : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
              }`}
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Work Email</span>
            </button>

            <button
              onClick={() => setActiveTab("student")}
              className={`py-2 px-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all ${
                activeTab === "student"
                  ? "bg-teal-600 text-white border-teal-600 shadow-sm"
                  : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Student ID</span>
            </button>
          </div>

          {/* Inputs */}
          <div className="space-y-3 pt-1">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Verified Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter full name"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 text-slate-800 transition-all font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                {activeTab === "student" ? "College Email / Student ID" : "Work Email"}
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full pl-3.5 pr-10 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 text-slate-800 transition-all font-medium"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-teal-600">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                </div>
              </div>
            </div>
          </div>

          {/* Trust Notice 1 (Blue) */}
          <div className="p-3.5 rounded-2xl bg-sky-50 border border-sky-100 flex items-start gap-3">
            <div className="w-7 h-7 rounded-full bg-sky-500 text-white flex-shrink-0 flex items-center justify-center mt-0.5">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="text-xs text-sky-900 leading-relaxed font-medium">
              Verify with LinkedIn/Work Email, or Student ID to get the trusted
              corporate badge.
            </div>
          </div>

          {/* Trust Notice 2 (Amber / Anti-Broker Guarantee) */}
          <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/70 flex items-start gap-3">
            <div className="w-7 h-7 rounded-full bg-amber-500 text-white flex-shrink-0 flex items-center justify-center mt-0.5">
              <Lock className="w-4 h-4" />
            </div>
            <div className="text-xs text-amber-950 leading-relaxed">
              <span className="font-bold">100% spam-free & verified.</span>{" "}
              Brokers & scammers are blocked automatically to keep PodMate safe.
            </div>
          </div>
        </div>

        {/* Bottom CTA Button */}
        <div className="pt-2">
          <button
            onClick={onNext}
            className="w-full py-3.5 rounded-full bg-gradient-to-r from-sky-500 to-teal-600 text-white font-bold text-sm shadow-md shadow-teal-500/20 hover:opacity-95 active:scale-[0.98] transition-all flex items-center justify-center"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
