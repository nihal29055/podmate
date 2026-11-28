"use client";

import React from "react";
import {
  ShieldCheck,
  Brain,
  Ban,
  Users2,
  Lock,
  Sparkles,
  ArrowRight,
} from "lucide-react";

export default function DarkBentoGrid() {
  const bentoItems = [
    {
      icon: <ShieldCheck className="w-5 h-5 text-[#F59E0B]" />,
      title: "Work Email Verification Protocol",
      monoBadge: "SECURITY CORE",
      description:
        "Every listing host and prospective flatmate undergoes mandatory corporate email domain verification (@google, @amazon, @capgemini) or institutional KYC.",
      metric: "100% Verified Profiles",
    },
    {
      icon: <Brain className="w-5 h-5 text-[#F59E0B]" />,
      title: "94% Lifestyle & Commute Sync",
      monoBadge: "COMPATIBILITY AI",
      description:
        "Algorithmically align sleep cycles, night coding habits, food preferences (pure vegetarian, vegan), and office shuttle distances within 10 minutes of tech corridors.",
      metric: "94%+ Long-Term Match Rate",
    },
    {
      icon: <Ban className="w-5 h-5 text-[#F59E0B]" />,
      title: "0% Broker Guarantee & Instant Ban",
      monoBadge: "NO COMMISSION",
      description:
        "Strict automated filters and community reporting instantly blacklists commercial brokers and fake agents soliciting viewing advance fees within 15 minutes.",
      metric: "₹0 Commission Ever Charged",
    },
    {
      icon: <Users2 className="w-5 h-5 text-[#F59E0B]" />,
      title: "Dedicated Women-Only Pods",
      monoBadge: "SAFETY CIRCLE",
      description:
        "Specialized gated circles verified exclusively for female tech professionals and students with confidential contact reveals and verified female hosts.",
      metric: "1,200+ Verified Women Pods",
    },
  ];

  return (
    <section className="py-24 bg-[#09090B] border-b border-white/[0.08] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-[#F59E0B] text-xs font-mono tracking-widest uppercase mb-4 font-semibold">
            <span>FOUNDATIONAL ARCHITECTURE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
            The 4 Pillars of PodMate
          </h2>
          <p className="text-sm text-zinc-400 mt-2 font-sans">
            Designed from scratch for engineers who value peace of mind, high standards,
            and Zero-Broker transparency.
          </p>
        </div>

        {/* Symmetrical 2x2 Dark Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {bentoItems.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#121216] rounded-[20px] p-8 border border-white/[0.08] hover:border-white/25 hover:-translate-y-1 transition-all duration-300 shadow-xl flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Subtle Ambient Hover Glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#F59E0B]/5 rounded-full blur-2xl group-hover:bg-[#F59E0B]/10 transition-all pointer-events-none" />

              <div>
                {/* Top Row: 44px Tinted Icon Container + Monospace Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/20 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className="text-[10px] font-mono tracking-widest uppercase text-[#F59E0B] px-2.5 py-1 rounded bg-[#F59E0B]/10 border border-[#F59E0B]/20 font-semibold">
                    {item.monoBadge}
                  </span>
                </div>

                {/* Bold Title & Muted Description */}
                <h3 className="text-xl font-bold text-white font-display mb-3 tracking-tight group-hover:text-amber-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed font-sans mb-8">
                  {item.description}
                </p>
              </div>

              {/* Bottom Metric Strip */}
              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
                <span className="text-xs font-mono font-semibold text-zinc-300">
                  {item.metric}
                </span>
                <span className="text-xs font-mono text-[#F59E0B] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>LEARN PROTOCOL</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
