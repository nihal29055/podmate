"use client";

import React, { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ReportBrokerModal from "@/components/trust/ReportBrokerModal";
import { ShieldAlert, ShieldCheck, AlertTriangle } from "lucide-react";

export default function SafetyGuidelinesPage() {
  const [reportOpen, setReportOpen] = useState(false);

  const rules = [
    {
      num: "01",
      title: 'Never Pay "Token Advances" Before Visiting',
      body: 'Always visit the society (e.g. Prestige Shantiniketan, Godrej United) in person, meet the flatmates, and inspect the room before transferring any security deposit. Genuine flatmates will never ask for payment to "hold" a viewing.',
    },
    {
      num: "02",
      title: "Look for Corporate & LinkedIn Badges",
      body: "Always prioritize connecting with profiles displaying verified employer badges like Capgemini ✓, Amazon ✓, or TCS ✓. These profiles have verified domain credentials directly with our system.",
    },
    {
      num: "03",
      title: "Female-Only Safe Circles",
      body: 'Female users can toggle the "Female-Only Safe Pods" filter. In this mode, contact information and listing location specifics are only accessible to other verified female working professionals and students.',
    },
    {
      num: "04",
      title: "Zero Tolerance for Brokers & Agents",
      body: "PodMate is exclusively a peer-to-peer flatmate network. Unregistered brokers, property managers charging commissions, and rental intermediaries are permanently barred.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 flex flex-col justify-between">
      <Navbar />

      <main className="flex-1">
        {/* Dark Header */}
        <section className="bg-[#09090B] bg-dot-grid bg-radial-spotlight py-20 border-b border-white/[0.08]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.08em] uppercase font-semibold text-[#F59E0B] bg-[#F59E0B]/10 px-3.5 py-1.5 rounded-full border border-[#F59E0B]/30">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>ZERO-BROKER &amp; TRUST HARNESS</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-[-0.03em] leading-[1.1] font-display">
              PodMate Safety Guidelines &amp;{" "}
              <span className="text-gradient-amber">Community Standards</span>
            </h1>

            <p className="text-base text-zinc-400 max-w-2xl mx-auto leading-relaxed font-sans">
              We take safety, privacy, and broker prevention very seriously.
              Please read our core safety principles before initiating any rental agreement.
            </p>
          </div>
        </section>

        {/* Light Section: Safety Rules Grid */}
        <section className="py-16 bg-[#F8F9FA] text-zinc-900 border-b border-[#E5E7EB]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {rules.map((rule) => (
                <div
                  key={rule.num}
                  className="light-card-surface rounded-2xl p-6 space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#F59E0B]/10 text-[#EA580C] border border-[#F59E0B]/25 flex items-center justify-center font-mono font-bold text-sm">
                    {rule.num}
                  </div>
                  <h3 className="text-base font-extrabold text-zinc-900 font-display">
                    {rule.title}
                  </h3>
                  <p className="text-xs text-zinc-600 leading-relaxed font-sans">
                    {rule.body}
                  </p>
                </div>
              ))}
            </div>

            {/* Report Broker Dark CTA Card */}
            <div className="p-8 rounded-2xl bg-[#121216] border border-white/[0.08] text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
              <div className="space-y-2 text-center sm:text-left">
                <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider font-bold text-[#F59E0B]">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Encountered an Agent or Scammer?</span>
                </div>
                <h3 className="text-xl font-extrabold font-display">
                  Report Broker Within 60 Seconds
                </h3>
                <p className="text-xs text-zinc-400 max-w-lg leading-relaxed font-sans">
                  If someone asks for brokerage, commission, or demands money before a flat
                  viewing, submit their phone number or handle. Our safety team acts within 15 minutes.
                </p>
              </div>

              <button
                onClick={() => setReportOpen(true)}
                className="px-6 py-3 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs font-mono uppercase tracking-wider shadow-lg transition-all flex items-center gap-2 flex-shrink-0"
              >
                <ShieldAlert className="w-4 h-4" />
                <span>Report a Broker</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <ReportBrokerModal isOpen={reportOpen} onClose={() => setReportOpen(false)} />
    </div>
  );
}
