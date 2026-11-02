"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ReportBrokerModal from "@/components/trust/ReportBrokerModal";
import {
  ShieldAlert,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Lock,
  Phone,
  Eye,
  FileCheck,
  ArrowRight,
} from "lucide-react";

export default function SafetyGuidelinesPage() {
  const [reportOpen, setReportOpen] = useState(false);

  return (
    <div className="min-h-screen bg-moon flex flex-col justify-between">
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="bg-gradient-to-b from-mercury-50/70 via-moon to-moon py-16 border-b border-slate-200/80">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-mercury-800 bg-mercury-100 px-3.5 py-1 rounded-full border border-mercury-200">
              <ShieldCheck className="w-3.5 h-3.5 text-mercury-600" />
              <span>Zero-Broker &amp; Trust Harness</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              PodMate Safety Guidelines &amp; Community Standards
            </h1>

            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
              We take safety, privacy, and broker prevention very seriously.
              Please read our core safety principles before initiating any rental agreement.
            </p>
          </div>
        </section>

        {/* Safety Rules Grid */}
        <section className="py-14 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Rule 1 */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center font-bold">
                1
              </div>
              <h3 className="text-base font-extrabold text-slate-900">
                Never Pay &quot;Token Advances&quot; Before Visiting
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Always visit the society (e.g. Prestige Shantiniketan, Godrej United)
                in person, meet the flatmates, and inspect the room before transferring
                any security deposit. Genuine flatmates will never ask for payment to &quot;hold&quot; a viewing.
              </p>
            </div>

            {/* Rule 2 */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-mercury-50 text-mercury-600 border border-mercury-200 flex items-center justify-center font-bold">
                2
              </div>
              <h3 className="text-base font-extrabold text-slate-900">
                Look for Corporate &amp; LinkedIn Badges
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Always prioritize connecting with profiles displaying verified employer
                badges like <b>Capgemini ✓</b>, <b>Amazon ✓</b>, or <b>TCS ✓</b>.
                These profiles have verified domain credentials directly with our system.
              </p>
            </div>

            {/* Rule 3 */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center font-bold">
                3
              </div>
              <h3 className="text-base font-extrabold text-slate-900">
                Female-Only Safe Circles
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Female users can toggle the &quot;Female-Only Safe Pods&quot; filter.
                In this mode, contact information and listing location specifics are only
                accessible to other verified female working professionals and students.
              </p>
            </div>

            {/* Rule 4 */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center font-bold">
                4
              </div>
              <h3 className="text-base font-extrabold text-slate-900">
                Zero Tolerance for Brokers &amp; Agents
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                PodMate is exclusively a peer-to-peer flatmate network. Unregistered brokers,
                property managers charging commissions, and rental intermediaries are
                permanently barred.
              </p>
            </div>
          </div>

          {/* Report Broker CTA */}
          <div className="p-8 rounded-3xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-2 text-center sm:text-left">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400">
                <AlertTriangle className="w-4 h-4" />
                <span>Encountered an Agent or Scammer?</span>
              </div>
              <h3 className="text-xl font-black">Report Broker Within 60 Seconds</h3>
              <p className="text-xs text-slate-400 max-w-lg leading-relaxed">
                If someone asks for brokerage, commission, or demands money before a flat
                viewing, submit their phone number or handle. Our safety team acts within 15 minutes.
              </p>
            </div>

            <button
              onClick={() => setReportOpen(true)}
              className="px-6 py-3 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-lg transition-all flex items-center gap-2 flex-shrink-0"
            >
              <ShieldAlert className="w-4 h-4" />
              <span>Report a Broker</span>
            </button>
          </div>
        </section>
      </main>

      <Footer />

      <ReportBrokerModal isOpen={reportOpen} onClose={() => setReportOpen(false)} />
    </div>
  );
}
