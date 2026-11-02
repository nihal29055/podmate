"use client";

import React, { useState } from "react";
import {
  X,
  Share2,
  Copy,
  Check,
  ShieldCheck,
  MapPin,
  Car,
  Sparkles,
} from "lucide-react";
import { Listing } from "@/types";

interface SharePitchCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  listing: Listing | null;
}

export default function SharePitchCardModal({
  isOpen,
  onClose,
  listing,
}: SharePitchCardModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !listing) return null;

  const shareUrl = typeof window !== "undefined"
    ? `${window.location.origin}/listing/${listing.id}`
    : `/listing/${listing.id}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(
      `Hey! Check out this verified flatmate room in ${listing.society}, ${listing.location} (₹${listing.rent}/mo - 0% Brokerage): ${shareUrl}`
    );
    window.open(`https://wa.me/?text=${text}`, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-100 p-6 space-y-5 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-black text-slate-900">
            <Share2 className="w-4 h-4 text-mercury-600" />
            <span>Share Room Pitch Card</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Branded Card Preview */}
        <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white space-y-4 shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-wider text-mercury-400 bg-mercury-950/80 border border-mercury-800 px-2.5 py-0.5 rounded-full">
              PodMate Verified Room
            </span>
            <span className="text-sm font-black text-white">
              ₹{listing.rent.toLocaleString()}/mo
            </span>
          </div>

          <div>
            <h3 className="text-base font-black text-white line-clamp-1">
              {listing.title}
            </h3>
            <div className="text-xs text-slate-300 flex items-center gap-1 mt-1">
              <MapPin className="w-3.5 h-3.5 text-mercury-400" />
              <span>{listing.society}, {listing.location}</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <img
                src={listing.flatmateAvatar}
                alt={listing.flatmateName}
                className="w-8 h-8 rounded-full object-cover border border-white"
              />
              <div>
                <div className="font-bold text-white leading-none">{listing.flatmateName}</div>
                <div className="text-[10px] text-sky-300 mt-0.5">{listing.company} Verified ✓</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-[10px] text-emerald-400 font-black">0% Brokerage</div>
              <div className="text-[9px] text-slate-400">{listing.matchScore}% Match</div>
            </div>
          </div>
        </div>

        {/* Share buttons */}
        <div className="space-y-2">
          <button
            onClick={handleWhatsAppShare}
            className="w-full py-2.5 px-4 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
          >
            <span>Share on WhatsApp</span>
          </button>

          <button
            onClick={handleCopy}
            className="w-full py-2.5 px-4 rounded-full border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Link Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-slate-500" />
                <span>Copy Shareable Link</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

