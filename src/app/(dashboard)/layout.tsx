"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  PlusCircle,
  MessageSquare,
  Heart,
  User,
  ShieldCheck,
  Search,
  LogOut,
  Menu,
  X,
  Sparkles,
  Compass,
} from "lucide-react";
import { currentUserMock } from "@/lib/db/mock-store";
import { UserProfile } from "@/types";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState<UserProfile>(currentUserMock);

  useEffect(() => {
    let isMounted = true;
    async function fetchUser() {
      try {
        const res = await fetch("/api/profile");
        if (res.ok) {
          const data = await res.json();
          if (data.profile && isMounted) {
            setUser(data.profile);
          }
        }
      } catch (err) {
        console.warn("Sidebar profile fetch error:", err);
      }
    }
    fetchUser();
    return () => {
      isMounted = false;
    };
  }, []);

  const navLinks = [
    { label: "My Listings", href: "/my-listings", icon: Home },
    { label: "Post a Listing", href: "/my-listings/create", icon: PlusCircle },
    { label: "Connection Requests", href: "/requests", icon: MessageSquare, badge: 2 },
    { label: "Saved Rooms", href: "/saved", icon: Heart },
    { label: "My Profile & Badges", href: "/profile", icon: User },
    { label: "Explore Tech Parks", href: "/search", icon: Compass },
  ];

  return (
    <div className="min-h-screen bg-moon flex flex-col md:flex-row">
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex w-64 bg-white border-r border-slate-200 flex-col justify-between p-5 sticky top-0 h-screen shadow-xs">
        <div className="space-y-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-mercury-600 to-mercury-500 flex items-center justify-center text-white font-black text-xl shadow-xs group-hover:scale-105 transition-transform">
              P
            </div>
            <div>
              <div className="text-xl font-black text-slate-800 leading-none">
                <span>Pod</span>
                <span className="text-mercury-600">Mate</span>
              </div>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                Dashboard
              </span>
            </div>
          </Link>

          {/* User Preview Card */}
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-mercury-50/70 to-sun-50/50 border border-mercury-200/80 flex items-center gap-3">
            <div className="relative">
              <img
                src={user.avatar}
                alt="Avatar"
                className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-xs"
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-mercury-500 rounded-full border-2 border-white"></span>
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold text-slate-900 truncate flex items-center gap-1">
                <span>{user.name}</span>
                <span className="text-[9px] bg-mercury-100 text-mercury-800 px-1.5 py-0.2 rounded font-black">
                  ✓
                </span>
              </div>
              <div className="text-[10px] text-slate-500 truncate">
                {user.company} Verified
              </div>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="space-y-1">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? "bg-mercury-50 text-mercury-800 border border-mercury-200/80 shadow-2xs"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon
                      className={`w-4 h-4 ${
                        isActive ? "text-mercury-600" : "text-slate-400"
                      }`}
                    />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="px-2 py-0.5 rounded-full bg-mercury-600 text-white text-[9px] font-black">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Trust & Logout */}
        <div className="space-y-3 pt-4 border-t border-slate-100">
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 text-[11px] text-slate-600 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-mercury-600 flex-shrink-0" />
            <span>0% Brokerage Protected</span>
          </div>

          <Link
            href="/"
            className="flex items-center gap-2 px-3 py-2 text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Return to Website Home</span>
          </Link>
        </div>
      </aside>

      {/* Mobile Top Navbar */}
      <header className="md:hidden bg-white border-b border-slate-200 p-4 flex items-center justify-between sticky top-0 z-30">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-mercury-600 to-mercury-500 flex items-center justify-center text-white font-black text-sm">
            P
          </div>
          <span className="font-black text-base text-slate-800">
            Pod<span className="text-mercury-600">Mate</span>
          </span>
        </Link>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-xl text-slate-700 hover:bg-slate-100"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 py-3 space-y-1">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <span>{item.label}</span>
              {item.badge && (
                <span className="px-2 py-0.5 rounded-full bg-mercury-600 text-white text-[9px] font-black">
                  {item.badge}
                </span>
              )}
            </Link>
          ))}
        </div>
      )}

      {/* Main Dashboard Canvas (Moon Pearl White) */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
