"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  Send,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  UserCheck,
  Sparkles,
  Phone,
  MessageSquare,
} from "lucide-react";

interface InboxChatProps {
  onBack?: () => void;
  onViewProfile?: () => void;
}

export default function InboxChatScreen({
  onBack,
  onViewProfile,
}: InboxChatProps) {
  const [messages, setMessages] = useState([
    {
      id: "1",
      sender: "amit",
      text: "Hello! Saw your listing for Whitefield, looking for a roommate who works in ITPL / Tech Park!",
      time: "10:32 AM",
    },
    {
      id: "2",
      sender: "me",
      text: "Hey Amit! Yes, it's still available. Our flat is just 10 mins from ITPL. When are you looking to move in?",
      time: "10:34 AM",
    },
    {
      id: "3",
      sender: "amit",
      text: "Planning from 1st of next month! I'm a non-smoker and work in Capgemini as a Lead Engineer.",
      time: "10:36 AM",
    },
  ]);

  const [inputText, setInputText] = useState("");
  const [showReportModal, setShowReportModal] = useState(false);

  const sendMessage = () => {
    if (!inputText.trim()) return;
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        sender: "me",
        text: inputText.trim(),
        time: "Just now",
      },
    ]);
    setInputText("");
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 text-slate-800 select-none overflow-hidden justify-between relative">
      {/* Top Header */}
      <div className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between shadow-sm flex-shrink-0">
        <div className="flex items-center gap-2.5">
          <button
            onClick={onBack}
            className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center transition-colors text-slate-700"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
              alt="Amit"
              className="w-9 h-9 rounded-full object-cover border border-slate-200"
            />
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"></span>
          </div>

          <div>
            <div className="text-xs font-bold text-slate-900 flex items-center gap-1">
              <span>Amit Kumar</span>
              <span className="text-[9px] bg-sky-100 text-sky-800 px-1 py-0.2 rounded font-bold">
                Capgemini ✓
              </span>
            </div>
            <div className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              <span>Online • Verified Match</span>
            </div>
          </div>
        </div>

        <button
          onClick={onViewProfile}
          className="text-xs font-bold text-teal-600 hover:text-teal-700 px-2 py-1 rounded-lg hover:bg-teal-50"
        >
          Profile
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {/* Compatibility Score Banner */}
        <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-emerald-950 flex items-center gap-1">
                <span>94% Compatibility Score</span>
              </div>
              <div className="text-[10px] text-emerald-700">
                Matched on Budget, Non-smoker, & IT Commute
              </div>
            </div>
          </div>
          <span className="text-xs font-black text-emerald-700 bg-white px-2 py-0.5 rounded-full shadow-xs">
            High Match
          </span>
        </div>

        {/* Chat Bubbles */}
        {messages.map((m) => {
          const isMe = m.sender === "me";
          return (
            <div
              key={m.id}
              className={`flex flex-col ${
                isMe ? "items-end" : "items-start"
              } space-y-1`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                  isMe
                    ? "bg-gradient-to-r from-sky-500 to-teal-600 text-white rounded-br-xs shadow-sm"
                    : "bg-white text-slate-800 rounded-bl-xs border border-slate-200 shadow-sm"
                }`}
              >
                {m.text}
              </div>
              <span className="text-[9px] text-slate-400 px-1">{m.time}</span>
            </div>
          );
        })}

        {/* Quick Safety Actions Section */}
        <div className="pt-2 space-y-2">
          <button
            onClick={onViewProfile}
            className="w-full py-2 px-3 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 transition-colors flex items-center justify-center gap-1.5"
          >
            <UserCheck className="w-3.5 h-3.5 text-teal-600" />
            <span>View their Listing / Profile</span>
          </button>

          <button
            onClick={() => setShowReportModal(true)}
            className="w-full py-2 px-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold hover:bg-rose-100 transition-colors flex items-center justify-center gap-1.5"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
            <span>Report Suspicious Behavior / Broker</span>
          </button>
        </div>
      </div>

      {/* Report Modal */}
      {showReportModal && (
        <div className="absolute inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 z-20">
          <div className="bg-white rounded-3xl p-5 max-w-xs w-full shadow-2xl space-y-3 text-center">
            <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-slate-900">
              Report User or Broker
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              PodMate has a strict 0-broker policy. If this user is charging
              brokerage or suspicious, our team will review and ban them within
              15 mins.
            </p>
            <div className="space-y-2 pt-2">
              <button
                onClick={() => setShowReportModal(false)}
                className="w-full py-2.5 rounded-full bg-rose-600 text-white text-xs font-bold hover:bg-rose-700"
              >
                Submit Report
              </button>
              <button
                onClick={() => setShowReportModal(false)}
                className="w-full py-2 rounded-full border border-slate-200 text-slate-600 text-xs font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Chat Input Bar */}
      <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 flex-shrink-0">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Type a message..."
          className="flex-1 px-4 py-2.5 text-xs rounded-full border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 text-slate-800 font-medium"
        />
        <button
          onClick={sendMessage}
          className="w-9 h-9 rounded-full bg-gradient-to-r from-sky-500 to-teal-600 text-white flex items-center justify-center shadow-sm hover:opacity-95 active:scale-95 transition-all flex-shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

