"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, ArrowRight, Heart } from "lucide-react";

export default function EditorialFooter() {
  return (
    <footer className="bg-[#09090B] border-t border-white/[0.08] text-zinc-400 py-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Col 1: Brand & Manifesto */}
          <div className="space-y-4 md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#F59E0B] to-[#EA580C] flex items-center justify-center text-zinc-950 font-black text-sm">
                P
              </div>
              <span className="text-xl font-extrabold text-white font-display">
                POD<span className="text-gradient-amber">MATE</span>
              </span>
            </Link>

            <p className="text-xs text-zinc-400 leading-relaxed">
              Direct peer-to-peer flatmate matchmaking network for tech professionals in
              Bengaluru. Built to eliminate brokers, predatory deposits, and incompatible roommates.
            </p>

            <div className="flex items-center gap-2 text-[11px] font-mono text-[#F59E0B]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>COMMUNITY VERIFICATION: ONLINE</span>
            </div>
          </div>

          {/* Col 2: Corridors & Tech Parks */}
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-white font-bold block mb-4">
              BENGALURU CORRIDORS
            </span>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/city/bengaluru/itpl-epip-zone" className="hover:text-white transition-colors">
                  ITPL &amp; EPIP Zone, Whitefield
                </Link>
              </li>
              <li>
                <Link href="/city/bengaluru/outer-ring-road-bellandur" className="hover:text-white transition-colors">
                  Outer Ring Road &amp; Bellandur
                </Link>
              </li>
              <li>
                <Link href="/city/bengaluru/manyata-tech-park" className="hover:text-white transition-colors">
                  Manyata Tech Park, Hebbal
                </Link>
              </li>
              <li>
                <Link href="/city/bengaluru/electronic-city-phase-1" className="hover:text-white transition-colors">
                  Electronic City Phase 1
                </Link>
              </li>
              <li>
                <Link href="/city/bengaluru/koramangala-hsr" className="hover:text-white transition-colors">
                  Koramangala &amp; HSR Layout
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Cohorts & Verification */}
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-white font-bold block mb-4">
              COMMUNITY &amp; SAFETY
            </span>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/cohorts" className="hover:text-white transition-colors">
                  Company Cohorts (Amazon, Capgemini)
                </Link>
              </li>
              <li>
                <Link href="/verify-work" className="hover:text-white transition-colors">
                  Corporate Work Email Verification
                </Link>
              </li>
              <li>
                <Link href="/safety-guidelines" className="hover:text-white transition-colors">
                  Zero Broker Ban Guarantee
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About PodMate Network
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Trust & Pledge */}
          <div className="p-5 rounded-2xl bg-[#121216] border border-white/[0.08] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-white font-bold text-xs mb-2">
                <ShieldCheck className="w-4 h-4 text-[#F59E0B]" />
                <span>The Zero-Broker Promise</span>
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed font-sans">
                Never pay a commission or viewing charge. Any user requesting fees is
                permanently purged from the platform.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-white/[0.08] text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
              PEER PROTECTED • 2026
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <div>© 2026 PODMATE NETWORK • ZERO BROKERAGE DIRECT TECH FLATMATE DISCOVERY</div>
          <div className="flex items-center gap-6">
            <Link href="/safety-guidelines" className="hover:text-zinc-300">
              PRIVACY
            </Link>
            <Link href="/safety-guidelines" className="hover:text-zinc-300">
              TERMS
            </Link>
            <Link href="/about" className="hover:text-zinc-300">
              MANIFESTO
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
