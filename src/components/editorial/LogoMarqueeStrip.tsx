"use client";

import React from "react";

export default function LogoMarqueeStrip() {
  const companies = [
    { name: "Google", tag: "Tech" },
    { name: "Amazon", tag: "E-Comm & AWS" },
    { name: "Capgemini", tag: "Consulting" },
    { name: "Microsoft", tag: "Cloud / AI" },
    { name: "TCS", tag: "IT Services" },
    { name: "Infosys", tag: "Digital" },
    { name: "Flipkart", tag: "Commerce" },
    { name: "Swiggy", tag: "Consumer Tech" },
    { name: "Uber", tag: "Mobility" },
    { name: "Cisco", tag: "Networking" },
    { name: "Goldman Sachs", tag: "FinTech" },
    { name: "Razorpay", tag: "Payments" },
  ];

  return (
    <section className="w-full bg-[#09090B] border-b border-white/[0.08] py-8 overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-4 mb-4 text-center">
        <span className="text-[11px] font-mono tracking-[0.1em] text-zinc-400 uppercase">
          FLATMATES FROM 120+ TOP TECH CAMPUSES &amp; STARTUPS IN BENGALURU
        </span>
      </div>

      <div className="w-full overflow-hidden mask-marquee-fade relative flex items-center py-2">
        <div className="animate-marquee-smooth flex items-center gap-14 whitespace-nowrap">
          {[...companies, ...companies].map((comp, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2.5 opacity-55 hover:opacity-100 transition-opacity cursor-pointer grayscale hover:grayscale-0"
            >
              <div className="w-7 h-7 rounded-md bg-white/[0.08] border border-white/[0.1] flex items-center justify-center font-mono font-bold text-xs text-white">
                {comp.name[0]}
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold tracking-tight text-white font-display">
                  {comp.name}
                </span>
                <span className="text-[9px] font-mono text-zinc-400 tracking-wider uppercase">
                  {comp.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
