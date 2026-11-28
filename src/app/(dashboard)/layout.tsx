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

  const isSeekerPortal = pathname.startsWith("/seeker");

  type NavItem = { label: string; href: string; icon: React.ComponentType<{ className?: string }>; badge?: number };

  const seekerNavLinks: NavItem[] = [
    { label: "Find Flats & Rooms", href: "/seeker", icon: Search },
    { label: "My Sent Requests", href: "/seeker/requests", icon: MessageSquare },
    { label: "Saved Rooms", href: "/saved", icon: Heart },
    { label: "Explore Tech Parks", href: "/search", icon: Compass },
  ];

  const hostNavLinks: NavItem[] = [
    { label: "My Posted Listings", href: "/my-listings", icon: Home },
    { label: "Post a Listing", href: "/my-listings/create", icon: PlusCircle },
    { label: "Incoming Leads", href: "/requests", icon: MessageSquare, badge: 2 },
    { label: "Lister Profile", href: "/profile", icon: User },
  ];

  const navLinks: NavItem[] = isSeekerPortal ? seekerNavLinks : hostNavLinks;

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 flex flex-col md:flex-row">
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex w-64 bg-[#121216] border-r border-white/[0.08] flex-col justify-between p-5 sticky top-0 h-screen">
        <div className="space-y-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#F59E0B] to-[#EA580C] flex items-center justify-center text-zinc-950 font-black text-lg shadow-[0_0_16px_rgba(245,158,11,0.3)] group-hover:scale-105 transition-transform">
              P
            </div>
            <div>
              <div className="text-lg font-extrabold text-white leading-none font-display">
                POD<span className="text-gradient-amber">MATE</span>
              </div>
              <span className="text-[9px] text-[#F59E0B] font-mono uppercase tracking-widest mt-0.5 block">
                {isSeekerPortal ? "SEEKER PORTAL" : "LISTER PORTAL"}
              </span>
            </div>
          </Link>

          {/* User Preview Card */}
          <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center gap-3">
            <div className="relative">
              <img
                src={user.avatar}
                alt="Avatar"
                className="w-10 h-10 rounded-full object-cover border-2 border-white/20 filter grayscale contrast-[1.1]"
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-[#F59E0B] rounded-full border-2 border-[#121216]"></span>
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold text-white truncate flex items-center gap-1 font-display">
                <span>{user.name}</span>
                <span className="text-[9px] bg-[#F59E0B]/15 text-[#F59E0B] px-1.5 py-0.2 rounded font-mono font-bold">
                  ✓
                </span>
              </div>
              <div className="text-[10px] font-mono text-zinc-400 truncate">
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
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-[#F59E0B]/10 text-[#F59E0B] border border-[#F59E0B]/25"
                      : "text-zinc-400 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon
                      className={`w-4 h-4 ${
                        isActive ? "text-[#F59E0B]" : "text-zinc-500"
                      }`}
                    />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="px-2 py-0.5 rounded-full bg-[#EA580C] text-white text-[9px] font-mono font-bold">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Trust & Logout */}
        <div className="space-y-3 pt-4 border-t border-white/[0.08]">
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-[11px] font-mono text-zinc-300 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#F59E0B] flex-shrink-0" />
            <span>0% BROKERAGE PROTECTED</span>
          </div>

          <Link
            href="/"
            className="flex items-center gap-2 px-3 py-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>RETURN TO HOME</span>
          </Link>
        </div>
      </aside>

      {/* Mobile Top Navbar */}
      <header className="md:hidden bg-[#121216] border-b border-white/[0.08] p-4 flex items-center justify-between sticky top-0 z-30">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#F59E0B] to-[#EA580C] flex items-center justify-center text-zinc-950 font-black text-sm">
            P
          </div>
          <span className="font-extrabold text-base text-white font-display">
            POD<span className="text-gradient-amber">MATE</span>
          </span>
        </Link>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-lg text-zinc-300 hover:bg-white/[0.05]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div className="md:hidden bg-[#121216] border-b border-white/[0.08] px-4 py-3 space-y-1">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold text-zinc-300 hover:bg-white/[0.04]"
            >
              <span>{item.label}</span>
              {item.badge && (
                <span className="px-2 py-0.5 rounded-full bg-[#EA580C] text-white text-[9px] font-mono font-bold">
                  {item.badge}
                </span>
              )}
            </Link>
          ))}
        </div>
      )}

      {/* Main Dashboard Canvas */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto bg-[#09090B]">
        <div className="max-w-6xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
