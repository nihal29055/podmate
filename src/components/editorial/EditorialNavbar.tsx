"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  ShieldCheck,
  PlusCircle,
  MessageSquare,
  Sparkles,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
} from "lucide-react";

interface EditorialNavbarProps {
  onOpenPostListing?: () => void;
  onOpenVerify?: () => void;
  onOpenInbox?: () => void;
  unreadMessagesCount?: number;
}

export default function EditorialNavbar({
  onOpenPostListing,
  onOpenVerify,
  onOpenInbox,
  unreadMessagesCount = 2,
}: EditorialNavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedHub, setSelectedHub] = useState("All Tech Parks");

  const techHubs = [
    "All Tech Parks",
    "ITPL & EPIP Zone, Whitefield",
    "Manyata Tech Park, Hebbal",
    "Outer Ring Road (Bellandur)",
    "Electronic City Phase 1",
    "Koramangala & HSR",
  ];

  return (
    <header className="sticky top-0 z-40 w-full h-[68px] bg-[#09090B]/75 backdrop-blur-[16px] border-b border-white/[0.08] flex items-center transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between gap-4">
        {/* Logo and Tag */}
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#F59E0B] to-[#EA580C] flex items-center justify-center text-white font-extrabold text-lg shadow-[0_0_16px_rgba(245,158,11,0.35)] group-hover:scale-105 transition-transform">
              P
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-white leading-none font-display">
                POD<span className="text-gradient-amber">MATE</span>
              </span>
              <span className="text-[10px] text-zinc-400 font-mono tracking-[0.08em] uppercase mt-0.5">
                VERIFIED TECH NETWORK
              </span>
            </div>
          </Link>

          {/* Quick Hub Filter Dropdown */}
          <div className="hidden lg:flex items-center relative group">
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#121216] border border-white/[0.08] hover:border-white/20 text-xs font-mono tracking-wide text-zinc-300 transition-colors">
              <MapPin className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>{selectedHub}</span>
              <ChevronDown className="w-3 h-3 text-zinc-500 group-hover:rotate-180 transition-transform" />
            </button>
            <div className="absolute top-full left-0 mt-2 w-64 bg-[#121216] border border-white/[0.1] rounded-xl p-2 hidden group-hover:block shadow-2xl z-50">
              <div className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase px-3 py-1">
                Select Corridor
              </div>
              {techHubs.map((hub) => (
                <button
                  key={hub}
                  onClick={() => setSelectedHub(hub)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                    selectedHub === hub
                      ? "bg-[#F59E0B]/10 text-[#F59E0B] font-semibold"
                      : "text-zinc-300 hover:bg-white/[0.04]"
                  }`}
                >
                  {hub}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-300 whitespace-nowrap">
          <Link
            href="/search"
            className="hover:text-white transition-colors tracking-tight hover:underline underline-offset-8 decoration-[#F59E0B]"
          >
            Explore Pods
          </Link>
          <Link
            href="/cohorts"
            className="hover:text-white transition-colors tracking-tight hover:underline underline-offset-8 decoration-[#F59E0B]"
          >
            Cohorts
          </Link>
          <Link
            href="/safety-guidelines"
            className="hover:text-white transition-colors tracking-tight hover:underline underline-offset-8 decoration-[#F59E0B]"
          >
            0% Broker Rule
          </Link>
        </nav>

        {/* Right: 2 Clean Role Entry Buttons (User / Seeker vs Lister / Host) */}
        <div className="hidden sm:flex items-center gap-2.5 flex-shrink-0">
          <Link
            href="/seeker"
            className="px-4 py-2 rounded-lg bg-[#121216] border border-white/[0.1] hover:border-white/25 text-zinc-200 hover:text-white text-xs font-mono uppercase tracking-wider font-semibold transition-all whitespace-nowrap"
          >
            User Dashboard
          </Link>

          <Link
            href="/my-listings"
            className="btn-gradient-amber text-zinc-950 font-bold text-xs px-4 py-2 rounded-lg transition-all active:scale-[0.98] font-mono uppercase tracking-wider shadow-md whitespace-nowrap"
          >
            Lister Dashboard
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-[#121216] border border-white/[0.08] text-zinc-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-[68px] left-0 w-full bg-[#09090B] border-b border-white/[0.08] p-5 shadow-2xl flex flex-col gap-4 animate-in fade-in slide-in-from-top-2">
          <Link
            href="/search"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-medium text-zinc-200 py-1.5 border-b border-white/[0.05]"
          >
            Explore Pods &amp; Rooms
          </Link>
          <Link
            href="/cohorts"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-medium text-zinc-200 py-1.5 border-b border-white/[0.05]"
          >
            Company Cohorts (Amazon, Capgemini, etc.)
          </Link>
          <Link
            href="/my-listings"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-medium text-zinc-200 py-1.5 border-b border-white/[0.05]"
          >
            Dashboard (My Listings &amp; Profile)
          </Link>
          <Link
            href="/login"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-medium text-[#F59E0B] py-1.5 border-b border-white/[0.05]"
          >
            Login / Work Email Sign In
          </Link>
          <Link
            href="/safety-guidelines"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-medium text-zinc-200 py-1.5 border-b border-white/[0.05]"
          >
            Trust &amp; 0% Broker Rules
          </Link>
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPostListing?.();
              }}
              className="btn-gradient-amber text-zinc-950 font-bold text-xs py-3 rounded-lg text-center"
            >
              Post a Room (Free)
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenVerify?.();
              }}
              className="bg-[#121216] border border-white/[0.08] text-zinc-200 font-mono text-xs py-3 rounded-lg text-center"
            >
              Verify Work Credentials
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
