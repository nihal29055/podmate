"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  MessageSquare,
  CheckCircle2,
  Clock,
  XCircle,
  Phone,
  ExternalLink,
  ArrowRight,
  Building2,
} from "lucide-react";
import { ConnectionRequest } from "@/types";
import { initialMockRequests } from "@/lib/db/mock-store";

export default function SeekerRequestsPage() {
  const [requestsList, setRequestsList] = useState<ConnectionRequest[]>(initialMockRequests);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function loadMySentRequests() {
      try {
        const res = await fetch("/api/connections/request");
        if (res.ok) {
          const data = await res.json();
          if (data.requests && isMounted) {
            setRequestsList(data.requests);
          }
        }
      } catch (err) {
        console.warn("Could not fetch sent requests:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadMySentRequests();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-display">
            My Sent Requests &amp; Leads
          </h1>
          <p className="text-xs text-zinc-400 mt-0.5 font-sans">
            Track flatmate approvals in real time. Once a Lister accepts, their WhatsApp unlocks below.
          </p>
        </div>

        <Link
          href="/seeker"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg btn-gradient-amber text-zinc-950 font-bold text-xs font-mono uppercase tracking-wider transition-all self-start sm:self-auto"
        >
          <span>Find More Flats</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {loading && requestsList.length === 0 ? (
        <div className="p-12 text-center bg-[#121216] rounded-2xl border border-white/[0.08] text-xs font-mono text-zinc-400">
          Loading your requests...
        </div>
      ) : requestsList.length === 0 ? (
        <div className="p-12 text-center bg-[#121216] rounded-2xl border border-white/[0.08]">
          <MessageSquare className="w-10 h-10 text-zinc-600 mx-auto mb-2" />
          <h3 className="text-sm font-bold text-white font-display">
            No connection requests sent yet
          </h3>
          <p className="text-xs text-zinc-400 mt-1 mb-4">
            Browse verified rooms and send an intro to unlock direct WhatsApp contact.
          </p>
          <Link
            href="/seeker"
            className="px-5 py-2.5 rounded-lg btn-gradient-amber text-zinc-950 font-bold text-xs font-mono uppercase"
          >
            Browse Flats
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {requestsList.map((req) => (
            <div
              key={req.id}
              className="p-6 rounded-2xl bg-[#121216] border border-white/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-5"
            >
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-[#F59E0B] bg-[#F59E0B]/10 border border-[#F59E0B]/25 px-2.5 py-0.5 rounded flex items-center gap-1">
                    <Building2 className="w-3 h-3" />
                    {req.society}
                  </span>

                  {req.status === "pending" && (
                    <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-amber-300 bg-amber-500/10 border border-amber-500/25 px-2.5 py-0.5 rounded flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      PENDING HOST APPROVAL
                    </span>
                  )}
                  {req.status === "accepted" && (
                    <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-0.5 rounded flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      ACCEPTED • CONTACT UNLOCKED
                    </span>
                  )}
                  {req.status === "declined" && (
                    <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-zinc-400 bg-white/[0.05] border border-white/[0.08] px-2.5 py-0.5 rounded flex items-center gap-1">
                      <XCircle className="w-3 h-3" />
                      DECLINED
                    </span>
                  )}
                </div>

                <h3 className="text-base font-extrabold text-white font-display">
                  {req.listingTitle}
                </h3>

                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs text-zinc-300 font-sans">
                  Your Intro: &quot;{req.message}&quot;
                </div>

                {req.status === "accepted" && req.whatsappNumber && (
                  <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs text-emerald-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-2">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-emerald-400" />
                      <span>
                        Lister WhatsApp Unlocked:{" "}
                        <b className="text-white font-mono">{req.whatsappNumber}</b>
                      </span>
                    </div>
                    <a
                      href={`https://wa.me/${req.whatsappNumber.replace(/[^0-9]/g, "")}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-1.5 rounded-lg bg-emerald-600 text-white font-mono font-bold text-[11px] hover:bg-emerald-500 flex items-center justify-center gap-1"
                    >
                      <span>Open WhatsApp</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <Link
                  href={`/listing/${req.listingId}`}
                  className="px-4 py-2 rounded-lg border border-white/[0.1] bg-[#18181D] text-xs font-mono text-zinc-200 hover:border-white/25 transition-colors"
                >
                  View Listing
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
