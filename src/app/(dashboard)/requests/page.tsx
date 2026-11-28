"use client";

import React, { useState, useEffect } from "react";
import {
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Phone,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { initialMockRequests } from "@/lib/db/mock-store";
import { ConnectionRequest } from "@/types";

export default function RequestsPage() {
  const [requestsList, setRequestsList] = useState<ConnectionRequest[]>(initialMockRequests);

  useEffect(() => {
    let isMounted = true;
    async function loadRequests() {
      try {
        const res = await fetch("/api/connections/request");
        if (res.ok) {
          const data = await res.json();
          if (data.requests && isMounted) {
            setRequestsList(data.requests);
          }
        }
      } catch (err) {
        console.warn("Could not load dynamic connection requests:", err);
      }
    }
    loadRequests();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleAction = async (id: string, action: "accepted" | "declined") => {
    try {
      const res = await fetch("/api/connections/respond", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ requestId: id, action }),
      });
      const data = await res.json();
      if (res.ok) {
        setRequestsList((prev) =>
          prev.map((r) => (r.id === id ? { ...r, status: action } : r))
        );
      }
    } catch {
      alert("Failed to respond to request.");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-display">
          Connection Requests &amp; Inquiries
        </h1>
        <p className="text-xs text-zinc-400 mt-0.5 font-sans">
          Verified flatmates who want to connect directly regarding your space.
        </p>
      </div>

      <div className="space-y-4">
        {requestsList.map((req) => (
          <div
            key={req.id}
            className="p-6 rounded-2xl bg-[#121216] border border-white/[0.08] flex flex-col md:flex-row md:items-start justify-between gap-5"
          >
            <div className="flex items-start gap-4 flex-1">
              <div className="relative flex-shrink-0">
                <img
                  src={req.senderAvatar}
                  alt={req.senderName}
                  className="w-14 h-14 rounded-full object-cover border-2 border-white/20 filter grayscale contrast-[1.1]"
                />
                <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-[#F59E0B] text-zinc-950 rounded-full border-2 border-[#121216] flex items-center justify-center text-[8px] font-black">
                  ✓
                </span>
              </div>

              <div className="space-y-2 flex-1">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-base font-extrabold text-white font-display">
                      {req.senderName}
                    </span>
                    <span className="text-[11px] font-mono bg-[#F59E0B]/10 text-[#F59E0B] border border-[#F59E0B]/25 font-bold px-2.5 py-0.5 rounded">
                      {req.senderCompany} Verified ✓
                    </span>
                    <span className="text-xs font-mono text-zinc-400">
                      {req.senderRole}
                    </span>
                  </div>
                  <div className="text-xs text-zinc-400 mt-1">
                    For: <span className="font-semibold text-zinc-200">{req.listingTitle}</span> ({req.society})
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs text-zinc-300 leading-relaxed font-sans">
                  &quot;{req.message}&quot;
                </div>

                {req.status === "accepted" && req.whatsappNumber && (
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs text-emerald-300 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-emerald-400" />
                      <span>
                        Direct WhatsApp Unlocked: <b className="text-white">{req.whatsappNumber}</b>
                      </span>
                    </div>
                    <a
                      href={`https://wa.me/${req.whatsappNumber.replace(/[^0-9]/g, "")}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-mono font-bold text-[11px] hover:bg-emerald-500 flex items-center gap-1"
                    >
                      <span>Open Chat</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex md:flex-col items-center justify-end gap-2 flex-shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-white/[0.08]">
              {req.status === "pending" ? (
                <>
                  <button
                    onClick={() => handleAction(req.id, "accepted")}
                    className="flex-1 md:flex-initial px-5 py-2.5 rounded-lg btn-gradient-amber text-zinc-950 font-bold text-xs font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Accept &amp; Unlock</span>
                  </button>
                  <button
                    onClick={() => handleAction(req.id, "declined")}
                    className="px-4 py-2 rounded-lg border border-white/[0.1] bg-[#18181D] text-zinc-400 hover:text-white text-xs font-mono"
                  >
                    Decline
                  </button>
                </>
              ) : (
                <span
                  className={`px-3 py-1 rounded-md text-xs font-mono uppercase font-bold ${
                    req.status === "accepted"
                      ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25"
                      : "bg-white/[0.05] text-zinc-400 border border-white/[0.08]"
                  }`}
                >
                  {req.status}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
