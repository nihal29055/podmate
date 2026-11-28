"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  CheckCircle2,
  Mail,
  GraduationCap,
  ArrowRight,
  Sparkles,
  Lock,
} from "lucide-react";
import { extractCompanyFromEmail } from "@/lib/auth/domain-blacklist";

export default function VerifyWorkPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"work" | "linkedin" | "student">("work");
  const [email, setEmail] = useState("rahul.verma@capgemini.com");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [verifiedCompany, setVerifiedCompany] = useState("");

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/verify-corporate/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error);
      } else {
        setOtpSent(true);
        setVerifiedCompany(data.company);
      }
    } catch {
      setError("Failed to dispatch OTP. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/verify-corporate/confirm-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error);
      } else {
        router.push("/profile");
      }
    } catch {
      setError("Verification failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090B] bg-dot-grid bg-radial-spotlight text-zinc-100 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full mx-auto">
        <div className="text-center mb-6">
          <Link href="/" className="inline-flex items-center gap-2.5 group mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F59E0B] to-[#EA580C] flex items-center justify-center text-zinc-950 font-black text-xl shadow-[0_0_20px_rgba(245,158,11,0.25)]">
              P
            </div>
            <div className="text-2xl font-extrabold text-white font-display">
              POD<span className="text-gradient-amber">MATE</span>
            </div>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-display">
            Verify Corporate Identity
          </h1>
          <p className="text-xs text-zinc-400 mt-1.5 font-sans">
            Unlock the official verified corporate badge &amp; 3.5x reach boost.
          </p>
        </div>

        <div className="bg-[#121216] p-6 sm:p-8 rounded-2xl shadow-2xl border border-white/[0.08] space-y-5">
          {/* Method Tabs */}
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => setActiveTab("work")}
              className={`py-2.5 px-1 text-[11px] font-mono uppercase tracking-wider rounded-xl border flex items-center justify-center gap-1.5 transition-all ${
                activeTab === "work"
                  ? "bg-[#F59E0B] text-zinc-950 border-[#F59E0B] font-bold"
                  : "bg-[#18181D] text-zinc-400 border-white/[0.08] hover:text-white"
              }`}
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Work</span>
            </button>

            <button
              onClick={() => setActiveTab("linkedin")}
              className={`py-2.5 px-1 text-[11px] font-mono uppercase tracking-wider rounded-xl border flex items-center justify-center gap-1.5 transition-all ${
                activeTab === "linkedin"
                  ? "bg-[#0a66c2] text-white border-[#0a66c2] font-bold"
                  : "bg-[#18181D] text-zinc-400 border-white/[0.08] hover:text-white"
              }`}
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28" />
              </svg>
              <span>LinkedIn</span>
            </button>

            <button
              onClick={() => setActiveTab("student")}
              className={`py-2.5 px-1 text-[11px] font-mono uppercase tracking-wider rounded-xl border flex items-center justify-center gap-1.5 transition-all ${
                activeTab === "student"
                  ? "bg-[#F59E0B] text-zinc-950 border-[#F59E0B] font-bold"
                  : "bg-[#18181D] text-zinc-400 border-white/[0.08] hover:text-white"
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Student</span>
            </button>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-xs text-rose-300 font-medium">
              {error}
            </div>
          )}

          {!otpSent ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-300 mb-1.5">
                  Corporate Work Email
                </label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@capgemini.com"
                    className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-white/[0.08] bg-[#18181D] font-medium text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#F59E0B]"
                  />
                  <Mail className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
                <div className="mt-2 flex items-center gap-1.5 text-[11px] text-zinc-400 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#F59E0B]" />
                  <span>Personal domains like Gmail &amp; Yahoo are blocked.</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/25 flex items-start gap-2.5">
                <div className="w-6 h-6 rounded-lg bg-[#F59E0B] text-zinc-950 flex-shrink-0 flex items-center justify-center mt-0.5">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <div className="text-[11px] text-zinc-300 leading-relaxed font-medium">
                  Verified employees receive direct inquiries from other techies
                  at Capgemini, Amazon, TCS, Google, and Infosys.
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-lg btn-gradient-amber text-zinc-950 font-bold text-xs font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 active:scale-95"
              >
                <span>{loading ? "Sending OTP Code..." : "Send Verification Code"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleConfirmOtp} className="space-y-4">
              <div className="p-3 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/25 text-xs text-[#FBBF24] font-medium">
                Code sent to <b>{email}</b>. Company identified: <b>{verifiedCompany}</b>. (Demo OTP: <b>123456</b>)
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-300 mb-1.5">
                  Enter 6-Digit OTP
                </label>
                <input
                  type="text"
                  maxLength={6}
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="123456"
                  className="w-full text-center tracking-widest text-lg py-2.5 rounded-xl border border-white/[0.08] bg-[#18181D] font-mono font-bold text-white focus:outline-none focus:border-[#F59E0B]"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-lg btn-gradient-amber text-zinc-950 font-bold text-xs font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 active:scale-95"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Confirm &amp; Unlock Verified Badge</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
