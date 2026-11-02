"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Search,
  PlusCircle,
  ShieldCheck,
  Bell,
  MessageSquare,
  User,
  ChevronDown,
  Menu,
  X,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

interface NavbarProps {
  onOpenPostListing?: () => void;
  onOpenVerify?: () => void;
  onOpenInbox?: () => void;
  unreadMessagesCount?: number;
}

export default function Navbar({
  onOpenPostListing,
  onOpenVerify,
  onOpenInbox,
  unreadMessagesCount = 2,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState("Whitefield, Bengaluru");

  const techParks = [
    "Whitefield, Bengaluru",
    "Manyata Tech Park, Hebbal",
    "ITPL & EPIP Zone",
    "Electronic City Phase 1",
    "Outer Ring Road (Bellandur)",
    "Koramangala & HSR",
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      {/* Top Trust Notice Strip */}
      <div className="bg-gradient-to-r from-sky-600 via-teal-600 to-emerald-600 text-white text-[11px] font-semibold py-1 px-4 text-center flex items-center justify-center gap-2">
        <ShieldCheck className="w-3.5 h-3.5" />
        <span>
          100% Verified Community: 0% Brokerage, 0% Spam. Connect only with
          corporate & student verified flatmates.
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo & City Dropdown */}
          <div className="flex items-center gap-5">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 to-teal-600 flex items-center justify-center text-white font-black text-xl shadow-sm shadow-teal-500/25 group-hover:scale-105 transition-transform">
                P
              </div>
              <div className="flex flex-col">
                <div className="text-2xl font-black tracking-tight leading-none flex items-center gap-0.5">
                  <span className="text-sky-600">Pod</span>
                  <span className="text-teal-600">Mate</span>
                </div>
                <span className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase">
                  Verified Coliving
                </span>
              </div>
            </Link>

            {/* Location Selector Dropdown */}
            <div className="hidden md:flex items-center">
              <div className="relative group">
                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200/80 text-xs font-semibold text-slate-700 transition-colors">
                  <MapPin className="w-3.5 h-3.5 text-teal-600" />
                  <span>{selectedCity}</span>
                  <ChevronDown className="w-3 h-3 text-slate-400 group-hover:rotate-180 transition-transform" />
                </button>

                {/* Dropdown Menu */}
                <div className="absolute top-full left-0 mt-1.5 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 p-1.5 hidden group-hover:block z-50">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 py-1.5">
                    Select Tech Hub / Area
                  </div>
                  {techParks.map((park) => (
                    <button
                      key={park}
                      onClick={() => setSelectedCity(park)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between transition-colors ${
                        selectedCity === park
                          ? "bg-teal-50 text-teal-700 font-bold"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <span>{park}</span>
                      {selectedCity === park && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation links (Desktop) */}
          <nav className="hidden xl:flex items-center gap-1 text-xs font-bold text-slate-600">
            <Link
              href="/search"
              className="px-3 py-1.5 rounded-full hover:bg-slate-100 hover:text-slate-900 transition-colors"
            >
              Explore Rooms
            </Link>
            <Link
              href="/cohorts"
              className="px-3 py-1.5 rounded-full hover:bg-slate-100 hover:text-slate-900 transition-colors"
            >
              Tech Cohorts
            </Link>
            <Link
              href="/dashboard/my-listings"
              className="px-3 py-1.5 rounded-full hover:bg-slate-100 hover:text-slate-900 transition-colors"
            >
              Dashboard
            </Link>
          </nav>

          {/* Right Action Icons & Buttons */}
          <div className="flex items-center gap-2.5">
            {/* Identity Verify CTA Button */}
            <Link
              href="/verify-work"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-mercury-50 border border-mercury-200 text-mercury-800 hover:bg-mercury-100 text-xs font-bold transition-all"
            >
              <ShieldCheck className="w-4 h-4 text-mercury-600" />
              <span>Verify ID</span>
              <span className="w-2 h-2 rounded-full bg-mercury-500"></span>
            </Link>

            {/* Post a Listing CTA */}
            <Link
              href="/dashboard/my-listings/create"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-mercury-600 to-mercury-500 hover:opacity-95 text-white text-xs font-bold shadow-sm shadow-mercury-500/20 transition-all active:scale-95"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Post Listing</span>
            </Link>

            {/* Inbox / Messages Button */}
            <Link
              href="/dashboard/requests"
              className="relative p-2 rounded-full text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              title="Requests & Inquiries"
            >
              <MessageSquare className="w-5 h-5" />
              {unreadMessagesCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-mercury-600 text-white text-[9px] font-black rounded-full flex items-center justify-center border-2 border-white">
                  {unreadMessagesCount}
                </span>
              )}
            </Link>

            {/* User Profile Avatar with Verified Badge */}
            <Link href="/dashboard/profile" className="relative flex items-center gap-2 pl-1" title="My Profile">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                  alt="User"
                  className="w-8 h-8 rounded-full object-cover border-2 border-mercury-500 shadow-xs"
                />
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-sky-500 text-white rounded-full border border-white flex items-center justify-center text-[7px] font-bold">
                  ✓
                </span>
              </div>
            </Link>

            {/* Mobile Hamburger toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-3">
          <div className="relative">
            <input
              type="text"
              placeholder="Search tech parks, rent, companies..."
              className="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-slate-800"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>

          <div className="flex flex-col gap-2 pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenVerify?.();
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-sky-50 text-sky-800 text-xs font-bold flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sky-600" />
                <span>Verify Your Corporate / Student ID</span>
              </div>
              <span className="text-[10px] bg-sky-200/60 px-2 py-0.5 rounded-full font-bold">
                100% Safe
              </span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPostListing?.();
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-sky-500 to-teal-600 text-white text-xs font-bold flex items-center justify-center gap-2"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Post a Room / Flatmate Listing</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenInbox?.();
              }}
              className="w-full py-2.5 px-4 rounded-xl border border-slate-200 text-slate-700 text-xs font-semibold flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-teal-600" />
                <span>Inbox & Compatibility Matches</span>
              </div>
              <span className="w-5 h-5 rounded-full bg-teal-600 text-white text-[10px] font-bold flex items-center justify-center">
                2
              </span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
