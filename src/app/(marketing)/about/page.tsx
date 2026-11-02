"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Heart,
  Users,
  Building2,
  Lock,
  ArrowRight,
} from "lucide-react";

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-moon flex flex-col justify-between">
      <Navbar />

      <main className="flex-1">
        {/* About Hero */}
        <section className="bg-gradient-to-b from-mercury-50/70 via-moon to-moon py-16 border-b border-slate-200/80">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-mercury-800 bg-mercury-100 px-3.5 py-1 rounded-full border border-mercury-200">
              <Sparkles className="w-3.5 h-3.5 text-mercury-600" />
              <span>Our Story &amp; Mission</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              We&apos;re Building the Safest,{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-mercury-600 to-mercury-500">
                0-Broker
              </span>{" "}
              Flatmate Network in India
            </h1>

            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
              PodMate was born in Whitefield, Bengaluru out of sheer frustration
              with pushy brokers, fake rental listings, and unverified roommates.
              We believe finding a home should be transparent, dignified, and direct.
            </p>
          </div>
        </section>

        {/* 3 Core Values (Harmonized with Moon, Mercury, and Sun) */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Moon (2) - Transparent Foundation */}
            <div className="p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center font-black text-xl">
                🌕
              </div>
              <h3 className="text-lg font-black text-slate-900">
                Moon (2): Serene, Transparent Living
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                No hidden lease terms, no sudden brokerage surcharges. Every cost
                (rent, deposit, maid, Wi-Fi) is openly displayed and split evenly
                between roommates before you move in.
              </p>
            </div>

            {/* Mercury (5) - Verification & Trust */}
            <div className="p-8 rounded-3xl bg-mercury-50/80 border border-mercury-200 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-mercury-500 text-white flex items-center justify-center font-black text-xl shadow-xs">
                🛡
              </div>
              <h3 className="text-lg font-black text-slate-900">
                Mercury (5): Certified Identity &amp; Trust
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed font-normal">
                Direct corporate verification and LinkedIn identity validation.
                Brokers and property agents are blocked completely so you only
                interact with real working professionals and verified students.
              </p>
            </div>

            {/* Sun (1) - Community Vibrancy */}
            <div className="p-8 rounded-3xl bg-sun-50 border border-sun-200 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-sun-500 text-white flex items-center justify-center font-black text-xl shadow-xs">
                ☀️
              </div>
              <h3 className="text-lg font-black text-slate-900">
                Sun (1): Lifestyle &amp; Vibe Matching
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed font-normal">
                Our 94%+ compatibility algorithm matches you with flatmates based
                on sleep schedule, dietary habits, and shared tech park commute routes.
              </p>
            </div>
          </div>
        </section>

        {/* Guarantee Banner */}
        <section className="py-12 bg-white border-y border-slate-100 text-center">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Our 100% Free Guarantee For Flatmates
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              PodMate will never charge you commission or viewing fees. If any user
              claims to be an agent charging a fee, report them immediately and
              they will be banned within 15 minutes.
            </p>
            <div className="pt-2">
              <Link
                href="/safety-guidelines"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-mercury-600 hover:text-mercury-700 underline"
              >
                <span>Read our Safety &amp; Anti-Broker Guidelines</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
