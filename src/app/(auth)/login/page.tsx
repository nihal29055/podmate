"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  Mail,
  Lock,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<"seeker" | "lister">("seeker");
  const [email, setEmail] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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
        setError(data.error || "Failed to send code.");
      } else {
        setOtpSent(true);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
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
        setError(data.error || "Invalid OTP code.");
      } else {
        router.push(role === "seeker" ? "/seeker" : "/my-listings");
      }
    } catch {
      setError("Verification failed. Please retry.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090B] bg-dot-grid bg-radial-spotlight text-zinc-100 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center px-4">
        <Link href="/" className="inline-flex items-center gap-3 group mb-5">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#F59E0B] to-[#EA580C] flex items-center justify-center text-zinc-950 font-black text-xl shadow-[0_0_20px_rgba(245,158,11,0.3)] group-hover:scale-105 transition-transform">
            P
          </div>
          <div className="text-2xl font-extrabold tracking-tight text-white font-display">
            POD<span className="text-gradient-amber">MATE</span>
          </div>
        </Link>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-display">
          Welcome to PodMate
        </h2>
        <p className="mt-1.5 text-xs text-zinc-400 font-sans">
          Direct flatmate matching exclusively for verified professionals &amp; students.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4">
        <div className="bg-[#121216] py-8 px-6 sm:px-10 rounded-2xl shadow-2xl border border-white/[0.08]">
          {/* Role Switcher (User vs Lister) */}
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#09090B] border border-white/[0.08] mb-5">
            <button
              type="button"
              onClick={() => setRole("seeker")}
              className={`py-2 rounded-lg text-[11px] font-mono uppercase tracking-wider font-bold transition-all ${
                role === "seeker"
                  ? "bg-[#F59E0B] text-zinc-950"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              🔍 User / Seeker
            </button>
            <button
              type="button"
              onClick={() => setRole("lister")}
              className={`py-2 rounded-lg text-[11px] font-mono uppercase tracking-wider font-bold transition-all ${
                role === "lister"
                  ? "bg-[#F59E0B] text-zinc-950"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              🏠 Lister / Host
            </button>
          </div>

          {/* Amber Trust Tag */}
          <div className="mb-6 p-3 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/25 flex items-center gap-2.5 text-[11px] font-mono text-[#F59E0B] font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 flex-shrink-0" />
            <span>0% BROKERAGE • 100% CORPORATE VERIFIED</span>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-xs text-rose-300 font-medium">
              {error}
            </div>
          )}

          {!otpSent ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-300 mb-1.5">
                  Work Email / University Email
                </label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@capgemini.com"
                    className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-white/[0.08] bg-[#18181D] focus:outline-none focus:border-[#F59E0B] font-medium text-white placeholder:text-zinc-500"
                  />
                  <Mail className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
                <p className="mt-1.5 text-[11px] text-zinc-500">
                  Enter your official email to unlock the verified corporate badge.
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-lg btn-gradient-amber text-zinc-950 font-bold text-xs font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <span>{loading ? "Sending Code..." : "Continue with Work Email"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/[0.08]" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="px-3 bg-[#121216] text-zinc-500 font-mono text-[10px] uppercase tracking-widest">
                    OR VERIFY VIA
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setEmail("rahul.verma@capgemini.com");
                  setOtpSent(true);
                }}
                className="w-full py-2.5 px-4 rounded-lg border border-white/[0.1] bg-[#18181D] hover:border-white/25 text-zinc-200 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <svg className="w-4 h-4 fill-[#0a66c2]" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28" />
                </svg>
                <span>Sign in with LinkedIn</span>
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="p-3 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/25 text-xs text-[#FBBF24] font-medium">
                We sent a 6-digit code to <b>{email}</b>. (Demo Code: <b>123456</b>)
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-300 mb-1.5">
                  6-Digit OTP Code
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
                className="w-full py-3 rounded-lg btn-gradient-amber text-zinc-950 font-bold text-xs font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <span>{loading ? "Verifying..." : "Verify & Continue to Profile"}</span>
                <CheckCircle2 className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setOtpSent(false)}
                className="w-full text-center text-xs font-mono text-zinc-400 hover:text-white"
              >
                Change Email Address
              </button>
            </form>
          )}

          <div className="mt-6 pt-4 border-t border-white/[0.08] text-center">
            <span className="text-xs text-zinc-400">
              New to PodMate?{" "}
              <Link
                href="/onboarding"
                className="text-[#F59E0B] font-bold hover:underline"
              >
                Complete Onboarding
              </Link>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
