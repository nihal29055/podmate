"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Lock, Heart, CheckCircle2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-14 pb-10 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Col 1: Brand & Promise */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-sky-400 to-teal-400 flex items-center justify-center text-slate-900 font-black text-lg">
                P
              </div>
              <div className="text-2xl font-black tracking-tight text-white">
                <span className="text-sky-400">Pod</span>
                <span className="text-teal-400">Mate</span>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-normal">
              Find your perfect housemate and shared room, hassle-free. Direct
              peer-to-peer flatmate matching exclusively for verified working
              professionals and students.
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-800 px-3 py-1.5 rounded-full">
              <ShieldCheck className="w-4 h-4" />
              <span>Strict 0-Broker Policy</span>
            </div>
          </div>

          {/* Col 2: Top Tech Parks & Hubs */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Bengaluru Tech Hubs
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link href="/city/bengaluru/itpl-whitefield" className="hover:text-mercury-400 transition-colors">
                  ITPL &amp; EPIP Zone, Whitefield
                </Link>
              </li>
              <li>
                <Link href="/city/bengaluru/manyata-hebbal" className="hover:text-mercury-400 transition-colors">
                  Manyata Tech Park, Hebbal
                </Link>
              </li>
              <li>
                <Link href="/city/bengaluru/orr-bellandur" className="hover:text-mercury-400 transition-colors">
                  Outer Ring Road, Bellandur
                </Link>
              </li>
              <li>
                <Link href="/city/bengaluru/electronic-city" className="hover:text-mercury-400 transition-colors">
                  Electronic City Phase 1 &amp; 2
                </Link>
              </li>
              <li>
                <Link href="/city/bengaluru/koramangala-hsr" className="hover:text-mercury-400 transition-colors">
                  Koramangala &amp; HSR Layout
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Safety & Verification */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Trust &amp; Community
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link href="/verify-work" className="hover:text-mercury-400 transition-colors flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-mercury-400" />
                  <span>LinkedIn Identity Verification</span>
                </Link>
              </li>
              <li>
                <Link href="/verify-work" className="hover:text-mercury-400 transition-colors flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-mercury-400" />
                  <span>Corporate Work Email Badges</span>
                </Link>
              </li>
              <li>
                <Link href="/safety-guidelines" className="hover:text-mercury-400 transition-colors flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-mercury-400" />
                  <span>Female-Only Filter &amp; Privacy</span>
                </Link>
              </li>
              <li>
                <Link href="/safety-guidelines" className="hover:text-mercury-400 transition-colors flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-mercury-400" />
                  <span>Report Broker or Scammer</span>
                </Link>
              </li>
              <li>
                <Link href="/cohorts" className="hover:text-mercury-400 transition-colors flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-mercury-400" />
                  <span>Workplace Cohorts</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Corporate Guarantee & Quick links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Company &amp; Guarantee
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link href="/about" className="hover:text-mercury-400 transition-colors">
                  About PodMate &amp; Mission
                </Link>
              </li>
              <li>
                <Link href="/safety-guidelines" className="hover:text-mercury-400 transition-colors">
                  0% Brokerage Policy
                </Link>
              </li>
              <li>
                <Link href="/search" className="hover:text-mercury-400 transition-colors">
                  Search All Bengaluru Rooms
                </Link>
              </li>
              <li>
                <Link href="/dashboard/my-listings/create" className="hover:text-mercury-400 transition-colors">
                  Post Your Room (Free)
                </Link>
              </li>
            </ul>
            <div className="pt-1 text-[11px] text-slate-500">
              Need assistance?{" "}
              <span className="text-mercury-400 font-semibold">support@podmate.in</span>
            </div>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>© {new Date().getFullYear()} PodMate Inc. All rights reserved.</div>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Built with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
            <span>for hassle-free coliving in Bengaluru</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

