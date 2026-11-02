"use client";

import React, { useState } from "react";
import GetStartedScreen from "./GetStartedScreen";
import VerifyProfileScreen from "./VerifyProfileScreen";
import FindFlatmatesScreen from "./FindFlatmatesScreen";
import RoomDetailScreen from "./RoomDetailScreen";
import PostListingScreen from "./PostListingScreen";
import InboxChatScreen from "./InboxChatScreen";
import {
  Smartphone,
  LayoutGrid,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ExternalLink,
} from "lucide-react";

export default function AllScreensView() {
  const [viewMode, setViewMode] = useState<"gallery" | "interactive">("gallery");
  const [activeInteractiveScreen, setActiveInteractiveScreen] = useState<
    "get-started" | "verify" | "find" | "detail" | "post" | "inbox"
  >("find");

  const screens = [
    {
      id: "get-started",
      title: "Get Started",
      component: (
        <GetStartedScreen
          onNavigate={(screen) => {
            if (screen === "verify") setActiveInteractiveScreen("verify");
          }}
        />
      ),
    },
    {
      id: "verify",
      title: "Verify Your Profile",
      component: (
        <VerifyProfileScreen
          onBack={() => setActiveInteractiveScreen("get-started")}
          onNext={() => setActiveInteractiveScreen("find")}
        />
      ),
    },
    {
      id: "find",
      title: "Find Flatmates & Rooms",
      component: (
        <FindFlatmatesScreen
          onSelectListing={() => setActiveInteractiveScreen("detail")}
          onMessageFlatmate={() => setActiveInteractiveScreen("inbox")}
          onOpenFilter={() => {}}
        />
      ),
    },
    {
      id: "detail",
      title: "Lister / Room Detail",
      component: (
        <RoomDetailScreen
          onBack={() => setActiveInteractiveScreen("find")}
          onMessage={() => setActiveInteractiveScreen("inbox")}
        />
      ),
    },
    {
      id: "post",
      title: "Post a Listing",
      component: (
        <PostListingScreen
          onBack={() => setActiveInteractiveScreen("find")}
          onNext={() => setActiveInteractiveScreen("find")}
        />
      ),
    },
    {
      id: "inbox",
      title: "Inbox & Chat",
      component: (
        <InboxChatScreen
          onBack={() => setActiveInteractiveScreen("find")}
          onViewProfile={() => setActiveInteractiveScreen("detail")}
        />
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-[#FFF9F2] text-slate-900 pb-16">
      {/* Top Application Header */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-amber-100/80 px-4 lg:px-8 py-3.5 shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Logo & Subtitle */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 to-teal-500 flex items-center justify-center text-white font-black text-xl shadow-sm shadow-teal-500/20">
              P
            </div>
            <div>
              <div className="text-xl font-black tracking-tight flex items-center gap-1">
                <span className="text-sky-600">Pod</span>
                <span className="text-teal-600">Mate</span>
                <span className="text-[10px] uppercase font-bold text-teal-800 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded-full ml-1.5">
                  Verified Coliving
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Find your perfect housemate, hassle-free. 100% broker-free & corporate verified.
              </p>
            </div>
          </div>

          {/* Controls: Mode Switcher & Quick Navigation */}
          <div className="flex items-center gap-2">
            <div className="inline-flex bg-slate-100 p-1 rounded-xl text-xs font-semibold">
              <button
                onClick={() => setViewMode("gallery")}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
                  viewMode === "gallery"
                    ? "bg-white text-slate-900 shadow-xs font-bold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5 text-teal-600" />
                <span>All 6 Screens (Overview)</span>
              </button>

              <button
                onClick={() => setViewMode("interactive")}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
                  viewMode === "interactive"
                    ? "bg-white text-slate-900 shadow-xs font-bold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Smartphone className="w-3.5 h-3.5 text-sky-600" />
                <span>Interactive Mobile Device</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Screen Mode 1: All 6 Screens Side-by-Side (Matches the reference image exactly!) */}
      {viewMode === "gallery" ? (
        <main className="max-w-[1600px] mx-auto px-4 lg:px-8 pt-8">
          {/* Introductory Banner */}
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 bg-teal-50 border border-teal-200 px-3 py-1 rounded-full mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Exact UI Design System for PodMate</span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight">
              End-to-End Application Flow
            </h1>
            <p className="text-xs lg:text-sm text-slate-600 mt-1">
              Scroll horizontally or interact with each screen. Click any screen to test it live!
            </p>
          </div>

          {/* Horizontal Gallery of all 6 phones */}
          <div className="flex items-start gap-6 overflow-x-auto pb-8 pt-2 no-scrollbar px-2 snap-x">
            {screens.map((screen, idx) => (
              <div
                key={screen.id}
                className="flex flex-col items-center flex-shrink-0 snap-center group"
              >
                {/* Screen Title */}
                <div className="text-center mb-3">
                  <span className="text-xs font-extrabold text-slate-800 tracking-wide uppercase bg-white/80 px-3 py-1 rounded-full shadow-2xs border border-amber-100">
                    {screen.title}
                  </span>
                </div>

                {/* Mobile Device Mockup Frame */}
                <div
                  onClick={() => {
                    setActiveInteractiveScreen(
                      screen.id as typeof activeInteractiveScreen
                    );
                    setViewMode("interactive");
                  }}
                  className="w-[310px] h-[640px] rounded-[2.75rem] p-3 bg-gradient-to-b from-amber-200/50 via-stone-200 to-amber-100 shadow-[0_20px_50px_rgba(217,119,6,0.15)] border-4 border-[#e5d5be] transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_25px_60px_rgba(20,184,166,0.2)] cursor-pointer relative"
                >
                  {/* Outer Bezel details */}
                  <div className="w-full h-full rounded-[2.25rem] bg-white overflow-hidden shadow-inner flex flex-col relative border border-slate-200/80">
                    {/* Speaker notch / dynamic island */}
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-4 bg-slate-900 rounded-full z-20 flex items-center justify-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-800 mr-2"></div>
                      <div className="w-1.5 h-1.5 rounded-full bg-slate-700"></div>
                    </div>

                    {/* Interactive Component Body */}
                    <div className="flex-1 w-full h-full overflow-hidden pt-3">
                      {screen.component}
                    </div>

                    {/* Home indicator bar */}
                    <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-24 h-1 bg-slate-300 rounded-full z-20 pointer-events-none"></div>
                  </div>
                </div>

                {/* Hover CTA hint */}
                <button
                  onClick={() => {
                    setActiveInteractiveScreen(
                      screen.id as typeof activeInteractiveScreen
                    );
                    setViewMode("interactive");
                  }}
                  className="mt-3 text-xs font-semibold text-teal-700 hover:text-teal-800 flex items-center gap-1 opacity-75 group-hover:opacity-100 transition-opacity"
                >
                  <span>Test this screen</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </main>
      ) : (
        /* Screen Mode 2: Focused Interactive Device Simulator */
        <main className="max-w-4xl mx-auto px-4 pt-6">
          {/* Screen Pills Bar */}
          <div className="flex items-center justify-center gap-1.5 flex-wrap mb-6">
            {screens.map((s) => (
              <button
                key={s.id}
                onClick={() =>
                  setActiveInteractiveScreen(
                    s.id as typeof activeInteractiveScreen
                  )
                }
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                  activeInteractiveScreen === s.id
                    ? "bg-gradient-to-r from-sky-500 to-teal-600 text-white shadow-sm"
                    : "bg-white text-slate-700 hover:bg-slate-50 border border-slate-200"
                }`}
              >
                {s.title}
              </button>
            ))}
          </div>

          {/* Centered Device */}
          <div className="flex justify-center">
            <div className="w-[360px] h-[720px] rounded-[3rem] p-3.5 bg-gradient-to-b from-amber-200/70 via-stone-200 to-amber-100 shadow-[0_25px_60px_rgba(13,148,136,0.18)] border-4 border-[#e2d0b5]">
              <div className="w-full h-full rounded-[2.4rem] bg-white overflow-hidden shadow-inner flex flex-col relative border border-slate-200/80">
                {/* Speaker notch */}
                <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-24 h-4 bg-slate-900 rounded-full z-20 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-slate-800 mr-2"></div>
                  <div className="w-2 h-2 rounded-full bg-slate-700"></div>
                </div>

                {/* Active Screen Component */}
                <div className="flex-1 w-full h-full overflow-hidden pt-4">
                  {
                    screens.find((s) => s.id === activeInteractiveScreen)
                      ?.component
                  }
                </div>

                {/* Bottom Home Indicator */}
                <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-28 h-1 bg-slate-300 rounded-full z-20 pointer-events-none"></div>
              </div>
            </div>
          </div>
        </main>
      )}
    </div>
  );
}

