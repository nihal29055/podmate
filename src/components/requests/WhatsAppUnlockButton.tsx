"use client";

import React, { useState } from "react";
import { MessageCircle, ShieldCheck, Lock, CheckCircle2 } from "lucide-react";

interface WhatsAppUnlockButtonProps {
  whatsappNumber?: string;
  isUnlocked?: boolean;
  onRequestUnlock?: () => void;
  className?: string;
}

export default function WhatsAppUnlockButton({
  whatsappNumber,
  isUnlocked = false,
  onRequestUnlock,
  className = "",
}: WhatsAppUnlockButtonProps) {
  const [copied, setCopied] = useState(false);

  if (isUnlocked && whatsappNumber) {
    const cleanNumber = whatsappNumber.replace(/[^0-9]/g, "");
    const waLink = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(
      "Hi! I found your room listing on PodMate. Let's connect!"
    )}`;

    return (
      <a
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all ${className}`}
      >
        <MessageCircle className="w-4 h-4 fill-white" />
        <span>Chat on WhatsApp ({whatsappNumber})</span>
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onRequestUnlock}
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md transition-all ${className}`}
    >
      <Lock className="w-3.5 h-3.5 text-amber-400" />
      <span>Unlock Direct WhatsApp</span>
    </button>
  );
}

