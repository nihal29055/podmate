"use client";

import React, { useState, useRef } from "react";
import { ShieldCheck, Sparkles, ArrowRight, QrCode, CheckCircle2 } from "lucide-react";

interface PerforatedTicketCardProps {
  onClaim?: () => void;
}

export default function PerforatedTicketCard({ onClaim }: PerforatedTicketCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = (mouseX / rect.width) * 100;
    const yPct = (mouseY / rect.height) * 100;

    // Maximum ±6 degrees rotation
    const rotateY = ((mouseX / rect.width) - 0.5) * 12;
    const rotateX = -((mouseY / rect.height) - 0.5) * 12;

    setTilt({ rotateX, rotateY });
    setGlare({ x: xPct, y: yPct, opacity: 0.18 });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
    setGlare({ x: 50, y: 50, opacity: 0 });
  };

  return (
    <section className="py-24 bg-[#09090B] border-b border-white/[0.08] relative overflow-hidden bg-dot-grid">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center">
        <div className="text-center max-w-xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-[#F59E0B] text-xs font-mono tracking-widest uppercase mb-3 font-semibold">
            <span>LIMITED ADMISSION PASS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
            Claim Your Verified Resident Pass
          </h2>
          <p className="text-sm text-zinc-400 mt-2 font-sans">
            Early access to unlisted luxury society pods in Whitefield, ORR, and Manyata
            with 0% brokerage.
          </p>
        </div>

        {/* 3D Perspective Card Wrapper */}
        <div
          className="w-full max-w-3xl"
          style={{ perspective: "1000px" }}
        >
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              transition: "transform 150ms ease-out",
            }}
            className="relative bg-[#121216] rounded-2xl border border-white/[0.12] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.7)] flex flex-col md:flex-row overflow-hidden group select-none cursor-pointer"
            onClick={onClaim}
          >
            {/* Dynamic Specular Radial Glare Following Cursor */}
            <div
              className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-30"
              style={{
                background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(245, 158, 11, ${glare.opacity}) 0%, transparent 60%)`,
              }}
            />

            {/* Left Ticket Main Body (Boarding Pass) */}
            <div className="flex-1 p-8 sm:p-10 flex flex-col justify-between relative z-20">
              {/* Metallic Sheen Accent Header */}
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#F59E0B] to-[#EA580C] flex items-center justify-center text-zinc-950 font-black text-sm">
                    P
                  </div>
                  <div>
                    <span className="text-xs font-mono font-bold tracking-widest text-zinc-400 uppercase block">
                      PODMATE RESIDENCE ADMIT
                    </span>
                    <span className="text-sm font-bold text-white font-display">
                      BENGALURU TECH CORRIDORS
                    </span>
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-[#F59E0B] text-[11px] font-mono tracking-wider font-semibold uppercase">
                  ZERO BROKER
                </span>
              </div>

              {/* Middle Pass Info */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 my-4">
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block">
                    DESTINATION
                  </span>
                  <span className="text-sm font-bold text-white font-display mt-0.5 block">
                    BLR / TECH PARKS
                  </span>
                  <span className="text-[11px] text-zinc-400">ITPL • ORR • E-City</span>
                </div>

                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block">
                    COMMUNITY VET
                  </span>
                  <span className="text-sm font-bold text-emerald-400 flex items-center gap-1 mt-0.5">
                    <ShieldCheck className="w-4 h-4" />
                    <span>CORPORATE KYC</span>
                  </span>
                  <span className="text-[11px] text-zinc-400">100% Guaranteed</span>
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block">
                    MOVE-IN WINDOW
                  </span>
                  <span className="text-sm font-bold text-[#F59E0B] font-mono mt-0.5 block">
                    IMMEDIATE / 2026
                  </span>
                  <span className="text-[11px] text-zinc-400">Priority Allocation</span>
                </div>
              </div>

              {/* Bottom CTA Bar */}
              <div className="mt-6 pt-6 border-t border-white/[0.08] flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-zinc-400 font-mono">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>SEATS AVAILABLE: 25 COHORT SLOTS</span>
                </div>

                <button className="btn-gradient-amber text-zinc-950 font-bold text-xs px-5 py-2.5 rounded-lg flex items-center gap-1.5 transition-all">
                  <span>ACTIVATE PASS</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Vertical Tear-Off Perforation Divider & Semicircle Cutouts */}
            <div className="relative flex md:flex-col items-center justify-between z-20">
              {/* Top Semicircular Cutout */}
              <div className="hidden md:block w-6 h-6 rounded-full bg-[#09090B] -mt-3 border border-white/[0.12] z-30" />

              {/* Dashed Tear Line */}
              <div className="hidden md:block flex-1 border-r border-dashed border-white/20 w-0 my-2" />
              <div className="md:hidden w-full border-t border-dashed border-white/20 my-2" />

              {/* Bottom Semicircular Cutout */}
              <div className="hidden md:block w-6 h-6 rounded-full bg-[#09090B] -mb-3 border border-white/[0.12] z-30" />
            </div>

            {/* Right Ticket Stub (Barcode & Serial) */}
            <div className="w-full md:w-56 p-6 sm:p-8 bg-[#18181D]/80 flex flex-col justify-between items-center text-center relative z-20 border-t md:border-t-0 md:border-l border-white/[0.08]">
              <div className="w-full flex items-center justify-between md:flex-col gap-2">
                <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase">
                  SEAT NO.
                </span>
                <span className="text-xl font-extrabold text-[#F59E0B] font-mono">
                  SEAT 01 / 25
                </span>
                <span className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest">
                  POD-BLR-2026-X
                </span>
              </div>

              {/* Stylized QR Code Box */}
              <div className="my-4 p-3 bg-white rounded-xl shadow-md flex items-center justify-center">
                <QrCode className="w-16 h-16 text-zinc-950" />
              </div>

              <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                SCAN TO VERIFY
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
