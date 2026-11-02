"use client";

import React, { useState } from "react";
import {
  X,
  ShieldCheck,
  CheckCircle2,
  Mail,
  GraduationCap,
  Lock,
  ArrowRight,
  Sparkles,
} from "lucide-react";

interface VerifyIdentityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onVerified?: (name: string, company: string) => void;
}

export default function VerifyIdentityModal({
  isOpen,
  onClose,
  onVerified,
}: VerifyIdentityModalProps) {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<"linkedin" | "work" | "student">(
    "work"
  );
  const [name, setName] = useState("Rahul Verma");
  const [email, setEmail] = useState("rahul.verma@capgemini.com");
  const [company, setCompany] = useState("Capgemini");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => {
      onVerified?.(name, company);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-100 flex flex-col relative animate-in fade-in zoom-in-95 duration-200">
        {/* Top Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-sky-500 to-teal-500 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-xs font-semibold text-teal-100">
                Step 1 of 3: Identity Verification
              </div>
              <h2 className="text-base font-black tracking-tight">
                Link Your Identity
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

        {/* Content Body */}
        <div className="p-6 space-y-4">
          {/* Method Tabs */}
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("linkedin")}
              className={`py-2 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition-all ${
                activeTab === "linkedin"
                  ? "bg-sky-500 text-white border-sky-500 shadow-sm"
                  : "bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300"
              }`}
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28" />
              </svg>
              <span>LinkedIn</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("work")}
              className={`py-2 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition-all ${
                activeTab === "work"
                  ? "bg-teal-600 text-white border-teal-600 shadow-sm"
                  : "bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300"
              }`}
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Work Email</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("student")}
              className={`py-2 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition-all ${
                activeTab === "student"
                  ? "bg-teal-600 text-white border-teal-600 shadow-sm"
                  : "bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300"
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Student ID</span>
            </button>
          </div>

          {/* Form Fields */}
          <form onSubmit={handleVerify} className="space-y-3 pt-1">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {activeTab === "student"
                  ? "College / University Email"
                  : "Corporate Work Email"}
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    const domain = e.target.value.split("@")[1]?.split(".")[0];
                    if (domain) {
                      setCompany(
                        domain.charAt(0).toUpperCase() + domain.slice(1)
                      );
                    }
                  }}
                  placeholder="name@company.com"
                  className="w-full pl-3.5 pr-10 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-teal-600">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                </div>
              </div>
            </div>

            {/* Corporate Badge Preview */}
            <div className="p-3 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-sky-500 text-white flex items-center justify-center font-bold text-xs">
                  {company.charAt(0)}
                </div>
                <div>
                  <div className="text-xs font-bold text-sky-950 flex items-center gap-1">
                    <span>{company} Verified Badge</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky-600" />
                  </div>
                  <div className="text-[10px] text-sky-700">
                    Will appear beside your profile & listings
                  </div>
                </div>
              </div>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                Ready
              </span>
            </div>

            {/* Anti-Broker Policy Notice */}
            <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-200/80 flex items-start gap-2.5">
              <div className="w-6 h-6 rounded-full bg-amber-500 text-white flex-shrink-0 flex items-center justify-center mt-0.5">
                <Lock className="w-3.5 h-3.5" />
              </div>
              <div className="text-[11px] text-amber-950 leading-relaxed font-medium">
                <span className="font-bold">100% spam-free guarantee.</span>{" "}
                Brokers and fake profiles are banned instantly. Your work email
                remains private.
              </div>
            </div>

            {/* Submit Action */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSuccess}
                className="w-full py-3 rounded-full bg-gradient-to-r from-sky-500 to-teal-600 text-white font-bold text-xs shadow-md shadow-teal-500/25 hover:opacity-95 active:scale-95 transition-all flex items-center justify-center gap-1.5"
              >
                {isSuccess ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 animate-bounce" />
                    <span>Identity Verified!</span>
                  </>
                ) : (
                  <>
                    <span>Verify & Unlock Trusted Badges</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

