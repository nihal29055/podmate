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
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">
          Connection Requests &amp; Inquiries
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Verified flatmates who want to connect directly regarding your space in Whitefield.
        </p>
      </div>

      <div className="space-y-4">
        {requestsList.map((req) => (
          <div
            key={req.id}
            className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm flex flex-col md:flex-row md:items-start justify-between gap-5"
          >
            <div className="flex items-start gap-4 flex-1">
              <div className="relative flex-shrink-0">
                <img
                  src={req.senderAvatar}
                  alt={req.senderName}
                  className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-xs"
                />
                <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-mercury-500 text-white rounded-full border-2 border-white flex items-center justify-center text-[8px] font-black">
                  ✓
                </span>
              </div>

              <div className="space-y-2 flex-1">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-base font-extrabold text-slate-900">
                      {req.senderName}
                    </span>
                    <span className="text-xs bg-sky-100 text-sky-800 font-bold px-2 py-0.5 rounded-full">
                      {req.senderCompany} Verified ✓
                    </span>
                    <span className="text-xs font-semibold text-slate-400">
                      {req.senderRole}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    For: <span className="font-bold text-slate-600">{req.listingTitle}</span> ({req.society})
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-700 leading-relaxed font-medium">
                  &quot;{req.message}&quot;
                </div>

                {req.status === "accepted" && req.whatsappNumber && (
                  <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-emerald-600" />
                      <span>
                        Direct WhatsApp Unlocked: <b>{req.whatsappNumber}</b>
                      </span>
                    </div>
                    <a
                      href={`https://wa.me/${req.whatsappNumber.replace(/[^0-9]/g, "")}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1 rounded-full bg-emerald-600 text-white font-bold text-[11px] hover:bg-emerald-700 flex items-center gap-1"
                    >
                      <span>Open Chat</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex md:flex-col items-center justify-end gap-2 flex-shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100">
              {req.status === "pending" ? (
                <>
                  <button
                    onClick={() => handleAction(req.id, "accepted")}
                    className="flex-1 md:flex-initial px-5 py-2.5 rounded-full bg-mercury-600 text-white font-bold text-xs shadow-md shadow-mercury-500/20 hover:bg-mercury-700 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Accept &amp; Unlock Contact</span>
                  </button>
                  <button
                    onClick={() => handleAction(req.id, "declined")}
                    className="px-4 py-2 rounded-full border border-slate-200 text-slate-500 hover:text-slate-700 text-xs font-semibold"
                  >
                    Decline
                  </button>
                </>
              ) : (
                <span
                  className={`px-3 py-1 rounded-full text-xs font-extrabold capitalize ${
                    req.status === "accepted"
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-slate-100 text-slate-600"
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
