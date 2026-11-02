"use client";

import React, { useState } from "react";
import {
  X,
  MessageCircle,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Lock,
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
  if (!isOpen || !listing) return null;

  const [message, setMessage] = useState(
    `Hi ${listing.flatmateName.split(" ")[0]}, I work at Capgemini as an engineer and loved your listing in ${listing.society}. Looking to move in next month!`
  );
  const [unlocked, setUnlocked] = useState(false);

  const handleSend = () => {
    setUnlocked(true);
    setTimeout(() => {
      onSuccess?.();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="relative">
            <img
              src={listing.flatmateAvatar}
              alt={listing.flatmateName}
              className="w-12 h-12 rounded-full object-cover border-2 border-teal-500 shadow-sm"
            />
            <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white"></span>
          </div>
          <div>
            <div className="text-sm font-black text-slate-900 flex items-center gap-1.5">
              <span>Connect with {listing.flatmateName}</span>
            </div>
            <div className="text-xs text-sky-700 font-bold">
              {listing.company} Verified • {listing.society}
            </div>
          </div>
        </div>

        {/* Compatibility highlight */}
        <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span className="text-xs font-bold text-emerald-950">
              {listing.matchScore}% Match on Lifestyle &amp; Commute
            </span>
          </div>
          <span className="text-[10px] font-black text-emerald-800 bg-white px-2 py-0.5 rounded-full">
            High
          </span>
        </div>

        {/* Privacy & WhatsApp unlock guarantee */}
        <div className="p-3 rounded-2xl bg-teal-50/80 border border-teal-200/80 mb-4 flex items-start gap-2.5">
          <div className="w-6 h-6 rounded-full bg-teal-600 text-white flex-shrink-0 flex items-center justify-center mt-0.5">
            <MessageCircle className="w-3.5 h-3.5" />
          </div>
          <div className="text-[11px] text-teal-950 leading-relaxed font-medium">
            <span className="font-bold">WhatsApp Direct Unlock:</span> Send your
            verified intro. Once accepted, both parties unlock verified phone
            numbers and direct chat.
          </div>
        </div>

        {/* Intro Message Box */}
        <div className="space-y-1 mb-4">
          <label className="block text-xs font-bold text-slate-700">
            Your Intro Message
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={3}
            className="w-full p-3 text-xs rounded-xl border border-slate-200 font-medium focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        <button
          onClick={handleSend}
          disabled={unlocked}
          className="w-full py-3 rounded-full bg-gradient-to-r from-sky-500 to-teal-600 text-white font-bold text-xs shadow-md shadow-teal-500/25 hover:opacity-95 transition-all flex items-center justify-center gap-2"
        >
          {unlocked ? (
            <>
              <CheckCircle2 className="w-4 h-4 animate-bounce" />
              <span>Connect Request Sent!</span>
            </>
          ) : (
            <>
              <span>Send Connect Request &amp; Unlock Chat</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}

