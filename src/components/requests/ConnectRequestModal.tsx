"use client";

import React, { useState } from "react";
import {
  X,
  MessageCircle,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { ListingItem } from "../website/RoomDetailModal";

interface ConnectRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  listing: ListingItem | null;
  onSuccess?: () => void;
}

export default function ConnectRequestModal({
  isOpen,
  onClose,
  listing,
  onSuccess,
}: ConnectRequestModalProps) {
  const [message, setMessage] = useState(
    listing
      ? `Hi ${listing.flatmateName.split(" ")[0]}, I work at Capgemini as an engineer and loved your listing in ${listing.society}. Looking to move in next month!`
      : ""
  );
  const [submitting, setSubmitting] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  if (!isOpen || !listing) return null;

  const defaultMsg =
    message ||
    `Hi ${listing.flatmateName.split(" ")[0]}, I work in tech and loved your listing in ${listing.society}. Looking to move in soon!`;

  const handleSend = async () => {
    setSubmitting(true);
    try {
      await fetch("/api/connections/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          listingId: listing.id,
          listingTitle: listing.title,
          society: listing.society,
          message: defaultMsg,
          senderName: "Rahul Verma",
          senderCompany: "Capgemini",
          senderRole: "Senior Consultant",
        }),
      });
    } catch (err) {
      console.warn("Failed to submit connect request:", err);
    } finally {
      setSubmitting(false);
      setUnlocked(true);
      setTimeout(() => {
        setUnlocked(false);
        onSuccess?.();
      }, 900);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#09090B]/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#121216] border border-white/[0.12] rounded-2xl max-w-md w-full p-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200 text-zinc-100">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-white/[0.06] text-zinc-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="relative">
            <img
              src={listing.flatmateAvatar}
              alt={listing.flatmateName}
              className="w-12 h-12 rounded-full object-cover border-2 border-[#F59E0B] filter grayscale contrast-[1.1]"
            />
            <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-[#121216]"></span>
          </div>
          <div>
            <div className="text-sm font-extrabold text-white font-display">
              Connect with {listing.flatmateName}
            </div>
            <div className="text-[11px] font-mono text-[#F59E0B] font-semibold">
              {listing.company} Verified • {listing.society}
            </div>
          </div>
        </div>

        {/* Compatibility highlight */}
        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-bold text-emerald-300">
              {listing.matchScore}% Match on Lifestyle &amp; Commute
            </span>
          </div>
          <span className="text-[10px] font-mono font-bold text-emerald-300 bg-emerald-500/15 px-2 py-0.5 rounded">
            HIGH
          </span>
        </div>

        {/* Privacy & WhatsApp unlock guarantee */}
        <div className="p-3 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/25 mb-4 flex items-start gap-2.5">
          <div className="w-6 h-6 rounded-lg bg-[#F59E0B] text-zinc-950 flex-shrink-0 flex items-center justify-center mt-0.5">
            <MessageCircle className="w-3.5 h-3.5" />
          </div>
          <div className="text-[11px] text-zinc-300 leading-relaxed font-medium">
            <span className="font-bold text-[#FBBF24]">WhatsApp Direct Unlock:</span>{" "}
            Send your verified intro to the Lister. Once accepted on their dashboard,
            WhatsApp contact unlocks for both sides.
          </div>
        </div>

        {/* Intro Message Box */}
        <div className="space-y-1.5 mb-5">
          <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400">
            Your Intro Message
          </label>
          <textarea
            value={defaultMsg}
            onChange={(e) => setMessage(e.target.value)}
            rows={3}
            className="w-full p-3 text-xs rounded-xl border border-white/[0.08] bg-[#18181D] text-white font-medium focus:outline-none focus:border-[#F59E0B]"
          />
        </div>

        <button
          onClick={handleSend}
          disabled={unlocked || submitting}
          className="w-full py-3 rounded-lg btn-gradient-amber text-zinc-950 font-bold text-xs font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-2 disabled:opacity-60"
        >
          {submitting ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : unlocked ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>Lead Sent to Lister!</span>
            </>
          ) : (
            <>
              <span>Send Connect Request</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
