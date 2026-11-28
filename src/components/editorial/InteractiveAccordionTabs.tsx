"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  Compass,
  MessageSquare,
  Key,
  ChevronDown,
  CheckCircle2,
  FileCheck,
  Zap,
} from "lucide-react";

export default function InteractiveAccordionTabs() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const steps = [
    {
      week: "WEEK 01",
      title: "Work Identity & Corporate Verification",
      subtitle: "Instant LinkedIn & Company Email KYC",
      description:
        "Every applicant validates their official work email (e.g. @amazon.com, @capgemini.com, @google.com) or active university credential. Receive an instant verified tamper-proof trust badge on your profile.",
      highlights: [
        "Automated OTP delivery via corporate domain",
        "Permanent zero-brokerage enforcement guarantee",
        "Public trust score and authenticated LinkedIn verification",
      ],
      tools: ["Google OAuth", "LinkedIn API", "Corporate SMTP", "Gov ID Shield"],
    },
    {
      week: "WEEK 02",
      title: "Lifestyle Compatibility & Commute Matching",
      subtitle: "Multi-parameter 94%+ Preference Algorithm",
      description:
        "Filter prospective flatmates by work shift (early riser vs night coder), diet (pure vegetarian, vegan, non-veg), hygiene habits, weekend guest policies, and corridor commute radius.",
      highlights: [
        "10-min commute radius to major Bengaluru tech parks",
        "Dietary and smoker/non-smoker strict matching",
        "Sleep cycle alignment prevents midnight noise clashes",
      ],
      tools: ["Distance Matrix", "Lifestyle Radar", "Quiet Hours Matrix"],
    },
    {
      week: "WEEK 03",
      title: "Direct In-App Messaging & Society Tour",
      subtitle: "Zero Middlemen. Zero Viewing Fees.",
      description:
        "Connect directly with the primary flatmate or room poster. Conduct virtual or in-person society walkthroughs in Prestige Shantiniketan, Adarsh Palm Retreat, or Sobha without brokers asking for upfront 'registration charges'.",
      highlights: [
        "Direct encrypted chat with flatmate",
        "Society amenity inspection checklist",
        "Zero broker interference guarantee",
      ],
      tools: ["Peer Messenger", "Direct WhatsApp Unlock", "Room VR Preview"],
    },
    {
      week: "WEEK 04",
      title: "Digital Agreement & Zero-Broker Move-In",
      subtitle: "Transparent Split Rent & Security Deposit",
      description:
        "Sign digital roommate agreements, split landlord security deposits fairly via clear cost breakdowns, and settle into your new tech corridor sanctuary with total clarity.",
      highlights: [
        "Standardized roommate agreement template",
        "Itemized cost-per-room transparent breakdown",
        "Immediate key handover and society gate registration",
      ],
      tools: ["Digital Lease", "Split Calculator", "GatePass KYC"],
    },
  ];

  return (
    <section
      id="how-it-works"
      className="py-24 bg-[#F8F9FA] border-b border-[#E5E7EB] text-zinc-900 relative"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3F4F6] border border-[#E5E7EB] text-[#374151] text-xs font-mono tracking-widest uppercase mb-3 font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#F59E0B]"></span>
            <span>MATCHING ROADMAP</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight font-display">
            The 4-Week Move-In Curriculum
          </h2>
          <p className="text-sm text-zinc-600 mt-2 font-sans">
            How tech professionals discover, vet, and finalize luxury flatshares in
            Bengaluru with total transparency.
          </p>
        </div>

        {/* Vertical Interactive Accordion Stack */}
        <div className="space-y-4">
          {steps.map((step, index) => {
            const isActive = activeTab === index;
            return (
              <div
                key={index}
                onClick={() => setActiveTab(index)}
                className={`bg-white rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden ${
                  isActive
                    ? "border-[#E5E7EB] shadow-[0_15px_35px_-10px_rgba(0,0,0,0.08)] relative"
                    : "border-[#E5E7EB]/80 hover:border-[#E5E7EB] hover:shadow-sm"
                }`}
              >
                {/* 3px Amber Left Accent Bar for Active Item */}
                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-[#F59E0B] to-[#EA580C]" />
                )}

                {/* Accordion Header */}
                <div className="p-6 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span
                      className={`text-xs font-mono font-bold tracking-wider px-2.5 py-1 rounded-md transition-colors ${
                        isActive
                          ? "bg-[#F59E0B]/10 text-[#EA580C] border border-[#F59E0B]/20"
                          : "bg-zinc-100 text-zinc-500"
                      }`}
                    >
                      {step.week}
                    </span>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-zinc-900 font-display">
                        {step.title}
                      </h3>
                      <p className="text-xs text-zinc-500 font-sans mt-0.5">
                        {step.subtitle}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-zinc-400 transition-transform duration-300 ${
                      isActive ? "rotate-180 text-[#EA580C] bg-[#F59E0B]/10" : ""
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </div>

                {/* Accordion Expanded Content */}
                {isActive && (
                  <div className="px-6 pb-6 pt-2 border-t border-zinc-100 animate-in fade-in duration-300">
                    <p className="text-sm text-zinc-700 leading-relaxed font-sans mb-5">
                      {step.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                      {step.highlights.map((h, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2 text-xs text-zinc-600 font-medium"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#EA580C] flex-shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>

                    {/* Compact Tool Icon Badges */}
                    <div className="pt-3 border-t border-zinc-100 flex items-center flex-wrap gap-2">
                      <span className="text-[10px] font-mono tracking-wider uppercase text-zinc-400 mr-2">
                        STACK &amp; CHECKS:
                      </span>
                      {step.tools.map((t, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-md bg-[#F8F9FA] border border-[#E5E7EB] text-[11px] font-mono font-semibold text-zinc-700 flex items-center gap-1"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
