"use client";

import React, { useRef } from "react";
import { Play, ChevronLeft, ChevronRight, ShieldCheck, Quote } from "lucide-react";

export default function VideoStoryCards() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const stories = [
    {
      id: "v1",
      name: "Rahul Verma",
      role: "SDE-2 at Capgemini",
      society: "Prestige Shantiniketan, Whitefield",
      duration: "0:45",
      headline: "Saved ₹28,000 on Brokerage in 48 Hours",
      thumbnail:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80",
      quote: "Met two fellow Capgemini devs. Shared a 3BHK flat right next to ITPL.",
    },
    {
      id: "v2",
      name: "Sneha Patel",
      role: "Product Designer at Amazon",
      society: "Godrej United, Whitefield",
      duration: "1:12",
      headline: "Female-Only Pod With Same Sleep Routine",
      thumbnail:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80",
      quote: "Verified LinkedIn & corporate badges eliminated creepy encounters entirely.",
    },
    {
      id: "v3",
      name: "Arjun Nambiar",
      role: "DevOps Engineer at Swiggy",
      society: "Adarsh Palm Retreat, Bellandur",
      duration: "0:58",
      headline: "Cut Commute from 75 Mins to 8 Mins",
      thumbnail:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=80",
      quote: "Lived next to Outer Ring Road with someone who respects quiet hours.",
    },
    {
      id: "v4",
      name: "Tanvi Shah",
      role: "Data Scientist at Google",
      society: "Total Environment, Mahadevapura",
      duration: "1:20",
      headline: "Found Flatmates Before Moving from Mumbai",
      thumbnail:
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=700&q=80",
      quote: "Locked in my room virtually via direct chat with the current tenant.",
    },
  ];

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const offset = direction === "left" ? -340 : 340;
      scrollContainerRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 bg-[#09090B] border-b border-white/[0.08] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/25 text-[#F59E0B] text-xs font-mono tracking-widest uppercase mb-3">
              <span>UNFILTERED STORIES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
              Real Techies. Zero Broker Tales.
            </h2>
          </div>

          {/* Carousel Arrow Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll("left")}
              className="w-10 h-10 rounded-full bg-[#121216] border border-white/[0.1] text-zinc-300 hover:text-white hover:border-white/30 flex items-center justify-center transition-all active:scale-[0.94]"
              aria-label="Previous Stories"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-10 h-10 rounded-full bg-[#121216] border border-white/[0.1] text-zinc-300 hover:text-white hover:border-white/30 flex items-center justify-center transition-all active:scale-[0.94]"
              aria-label="Next Stories"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Snap-Scroll 9:16 Video Story Cards */}
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-4 no-scrollbar snap-x snap-mandatory"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {stories.map((story) => (
            <div
              key={story.id}
              className="flex-shrink-0 w-[270px] sm:w-[290px] aspect-[9/16] rounded-[20px] overflow-hidden relative group bg-[#121216] border border-white/[0.08] hover:border-white/25 transition-all duration-300 snap-start shadow-2xl cursor-pointer"
            >
              {/* Thumbnail Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105 filter grayscale contrast-[1.2]"
                style={{ backgroundImage: `url(${story.thumbnail})` }}
              />

              {/* Gradient Vignette Overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, #09090B 15%, rgba(9,9,11,0.65) 55%, transparent 85%)",
                }}
              />

              {/* Top Monospace Tag & Duration */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                <span className="px-2.5 py-1 rounded-md bg-[#09090B]/80 backdrop-blur-md border border-white/10 text-[10px] font-mono tracking-wider text-[#F59E0B] font-semibold uppercase">
                  VERIFIED STORY
                </span>
                <span className="px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-white text-[10px] font-mono">
                  {story.duration}
                </span>
              </div>

              {/* Centered Glassmorphic Circular Play Button (48px) */}
              <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                <div className="w-12 h-12 rounded-full bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center text-white shadow-2xl group-hover:scale-110 group-hover:bg-[#F59E0B] group-hover:text-zinc-950 transition-all duration-300">
                  <Play className="w-5 h-5 ml-0.5 fill-current" />
                </div>
              </div>

              {/* Bottom Text Overlay */}
              <div className="absolute bottom-5 left-5 right-5 z-10 flex flex-col">
                <h3 className="text-sm font-bold text-white font-display leading-snug mb-1">
                  {story.headline}
                </h3>
                <p className="text-xs text-zinc-300 font-sans line-clamp-2 italic mb-3">
                  &quot;{story.quote}&quot;
                </p>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-white flex items-center gap-1">
                      <span>{story.name}</span>
                      <ShieldCheck className="w-3 h-3 text-[#F59E0B]" />
                    </div>
                    <div className="text-[10px] font-mono text-zinc-400 truncate max-w-[170px]">
                      {story.role}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
