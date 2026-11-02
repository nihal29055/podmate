"use client";

import React, { useState } from "react";
import {
  X,
  Send,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  UserCheck,
  Sparkles,
  Search,
} from "lucide-react";
import { ListingItem } from "./RoomDetailModal";

interface InboxChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  initialListing?: ListingItem | null;
}

export default function InboxChatDrawer({
  isOpen,
  onClose,
  initialListing,
}: InboxChatDrawerProps) {
  if (!isOpen) return null;

  const contacts = [
    {
      id: "1",
      name: initialListing ? initialListing.flatmateName : "Amit Kumar",
      avatar: initialListing
        ? initialListing.flatmateAvatar
        : "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      company: initialListing ? initialListing.company : "Capgemini",
      lastMsg: "Saw your listing for Whitefield, looking for a roommate!",
      time: "10:34 AM",
      unread: 1,
    },
    {
      id: "2",
      name: "Sneha Patel",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      company: "Amazon",
      lastMsg: "Hey! When can we schedule a flat visit this weekend?",
      time: "Yesterday",
      unread: 0,
    },
    {
      id: "3",
      name: "Rohit Verma",
      avatar:
        "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80",
      company: "TCS",
      lastMsg: "Is the attached washroom room still available?",
      time: "2d ago",
      unread: 0,
    },
  ];

  const [activeContact, setActiveContact] = useState(contacts[0]);
  const [messages, setMessages] = useState([
    {
      id: "1",
      sender: "contact",
      text: "Hello! Saw your listing for Whitefield, looking for a roommate who works in Tech Park!",
      time: "10:32 AM",
    },
    {
      id: "2",
      sender: "me",
      text: "Hey! Yes, it's available. The flat is just 10 mins from ITPL with gym and high-speed Wi-Fi. When are you planning to move in?",
      time: "10:34 AM",
    },
    {
      id: "3",
      sender: "contact",
      text: "Planning from 1st of next month! I'm a non-smoker and work in Capgemini as a Lead Engineer.",
      time: "10:36 AM",
    },
  ]);

  const [inputMsg, setInputMsg] = useState("");
  const [reportModalOpen, setReportModalOpen] = useState(false);

  const sendMessage = () => {
    if (!inputMsg.trim()) return;
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        sender: "me",
        text: inputMsg.trim(),
        time: "Just now",
      },
    ]);
    setInputMsg("");
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex justify-end animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col relative animate-in slide-in-from-right duration-300 border-l border-slate-200">
        {/* Top Header */}
        <div className="px-6 py-4 border-b border-slate-200 bg-white flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-black text-slate-900 tracking-tight">
              Inbox & Compatibility Matches
            </h2>
            <span className="text-xs bg-teal-50 text-teal-700 font-bold px-2.5 py-0.5 rounded-full border border-teal-200">
              Verified Chat
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body: Split view on desktop, active chat focus */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left Contacts List (Hidden on mobile if chatting) */}
          <div className="hidden sm:block w-64 border-r border-slate-100 bg-slate-50 overflow-y-auto p-3 space-y-2">
            <div className="text-[10px] uppercase font-bold text-slate-400 px-2 tracking-wider">
              Recent Matches
            </div>
            {contacts.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveContact(c)}
                className={`w-full p-2.5 rounded-2xl text-left flex items-start gap-2.5 transition-all ${
                  activeContact.id === c.id
                    ? "bg-white shadow-xs border border-teal-200"
                    : "hover:bg-slate-100/80"
                }`}
              >
                <div className="relative flex-shrink-0">
                  <img
                    src={c.avatar}
                    alt={c.name}
                    className="w-10 h-10 rounded-full object-cover border border-slate-200"
                  />
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white"></span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 truncate">
                      {c.name}
                    </span>
                    <span className="text-[9px] text-slate-400">{c.time}</span>
                  </div>
                  <div className="text-[10px] text-sky-700 font-semibold truncate">
                    {c.company} Verified ✓
                  </div>
                  <p className="text-[11px] text-slate-500 truncate mt-0.5">
                    {c.lastMsg}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Right Active Conversation Area */}
          <div className="flex-1 flex flex-col justify-between bg-white overflow-hidden">
            {/* Active Header */}
            <div className="px-5 py-3 border-b border-slate-100 flex items-center justify-between bg-white flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    src={activeContact.avatar}
                    alt={activeContact.name}
                    className="w-10 h-10 rounded-full object-cover border border-slate-200"
                  />
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"></span>
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <span>{activeContact.name}</span>
                    <span className="text-[10px] bg-sky-100 text-sky-800 px-2 py-0.2 rounded-full font-bold">
                      {activeContact.company} ✓
                    </span>
                  </div>
                  <div className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    <span>Online • Direct Flatmate</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setReportModalOpen(true)}
                className="text-xs text-rose-600 hover:text-rose-700 font-semibold px-2.5 py-1 rounded-lg hover:bg-rose-50 flex items-center gap-1 transition-colors"
                title="Report broker or spam"
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Report Broker</span>
              </button>
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 overflow-y-auto p-5 space-y-3.5 bg-slate-50/50">
              {/* Compatibility Score Banner from reference image */}
              <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200/90 flex items-center justify-between shadow-xs">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-emerald-950">
                      94% Compatibility Score
                    </div>
                    <div className="text-[11px] text-emerald-700">
                      Matched on Budget, Non-smoker habits, & IT Commute
                    </div>
                  </div>
                </div>
                <span className="text-[11px] font-black text-emerald-800 bg-white px-2.5 py-1 rounded-full shadow-2xs">
                  High Match
                </span>
              </div>

              {/* Chat bubbles */}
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
                      className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${
                        isMe
                          ? "bg-gradient-to-r from-sky-500 to-teal-600 text-white rounded-br-xs shadow-xs"
                          : "bg-white text-slate-800 rounded-bl-xs border border-slate-200/90 shadow-xs"
                      }`}
                    >
                      {m.text}
                    </div>
                    <span className="text-[10px] text-slate-400 px-1">
                      {m.time}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Chat Input Bar */}
            <div className="p-4 bg-white border-t border-slate-100 flex items-center gap-2.5 flex-shrink-0">
              <input
                type="text"
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Type your message to verified flatmate..."
                className="flex-1 px-4 py-2.5 text-xs rounded-full border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 font-medium text-slate-800"
              />
              <button
                onClick={sendMessage}
                className="w-10 h-10 rounded-full bg-gradient-to-r from-sky-500 to-teal-600 text-white flex items-center justify-center shadow-md shadow-teal-500/20 hover:opacity-95 active:scale-95 transition-all flex-shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Report Broker Modal */}
      {reportModalOpen && (
        <div className="fixed inset-0 z-60 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-base text-slate-900">
              Report Broker or Suspicious Behavior
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              PodMate has a strict 0-broker policy. If someone asks for brokerage,
              upfront advance without viewing, or behaves unprofessionally, report
              them and our safety team will take action within 15 mins.
            </p>
            <div className="space-y-2 pt-2">
              <button
                onClick={() => setReportModalOpen(false)}
                className="w-full py-2.5 rounded-full bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 transition-colors"
              >
                Report & Block User
              </button>
              <button
                onClick={() => setReportModalOpen(false)}
                className="w-full py-2 rounded-full border border-slate-200 text-slate-600 text-xs font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

