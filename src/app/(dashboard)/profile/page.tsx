"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  CheckCircle2,
  Briefcase,
  Mail,
  MapPin,
  Sparkles,
  Edit,
  Save,
} from "lucide-react";
import { currentUserMock } from "@/lib/db/mock-store";
import VerificationBadge from "@/components/trust/VerificationBadge";

export default function ProfilePage() {
  const [user, setUser] = useState(currentUserMock);
  const [editing, setEditing] = useState(false);
  const [bio, setBio] = useState(user.bio);
  const [budget, setBudget] = useState(user.targetBudget);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    let isMounted = true;
    async function loadProfile() {
      try {
        const res = await fetch("/api/profile");
        if (res.ok) {
          const data = await res.json();
          if (data.profile && isMounted) {
            setUser(data.profile);
            setBio(data.profile.bio);
            setBudget(data.profile.targetBudget);
          }
        }
      } catch (err) {
        console.warn("Could not load dynamic profile:", err);
      }
    }
    loadProfile();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleSave = async () => {
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bio, targetBudget: budget }),
      });
      if (res.ok) {
        const data = await res.json();
        setUser(data.profile);
      }
    } catch {
      setUser((prev) => ({ ...prev, bio, targetBudget: budget }));
    }
    setEditing(false);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-display">
            My Verified Profile
          </h1>
          <p className="text-xs text-zinc-400 mt-0.5 font-sans">
            Your credentials and roommate compatibility profile.
          </p>
        </div>

        {editing ? (
          <button
            onClick={handleSave}
            className="px-5 py-2.5 rounded-lg btn-gradient-amber text-zinc-950 font-bold text-xs font-mono uppercase tracking-wider flex items-center gap-1.5"
          >
            <Save className="w-4 h-4" />
            <span>Save Profile</span>
          </button>
        ) : (
          <button
            onClick={() => setEditing(true)}
            className="px-4 py-2 rounded-lg border border-white/[0.1] bg-[#121216] text-zinc-200 font-mono text-xs uppercase hover:border-white/25 flex items-center gap-1.5"
          >
            <Edit className="w-4 h-4 text-[#F59E0B]" />
            <span>Edit Habits</span>
          </button>
        )}
      </div>

      {savedNotice && (
        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs text-emerald-300 font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Profile changes saved successfully!</span>
        </div>
      )}

      {/* Profile Card Header */}
      <div className="p-6 rounded-2xl bg-[#121216] border border-white/[0.08] flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
        <div className="relative">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-20 h-20 rounded-full object-cover border-2 border-white/20 filter grayscale contrast-[1.1]"
          />
          <span className="absolute bottom-0 right-0 w-5 h-5 bg-[#F59E0B] text-zinc-950 rounded-full border-2 border-[#121216] flex items-center justify-center text-[10px] font-black">
            ✓
          </span>
        </div>

        <div className="space-y-2 flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-extrabold text-white font-display">{user.name}</h2>
              <div className="text-xs text-zinc-400 font-mono">{user.role}</div>
            </div>
            <div className="flex items-center gap-2">
              <VerificationBadge type="corporate" companyOrCollege={user.company} size="md" />
              <VerificationBadge type="linkedin" size="md" />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-xs text-zinc-400">
            <span className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#F59E0B]" />
              {user.email}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#F59E0B]" />
              Whitefield (ITPL corridor)
            </span>
          </div>
        </div>
      </div>

      {/* Amber Boost Card */}
      <div className="p-5 rounded-2xl bg-[#F59E0B]/10 border border-[#F59E0B]/25 flex items-start gap-3.5">
        <div className="w-10 h-10 rounded-xl bg-[#F59E0B] text-zinc-950 flex items-center justify-center flex-shrink-0">
          <Sparkles className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <h3 className="text-sm font-extrabold text-[#FBBF24] font-display">
            Premium Verification Status: 3.5x Match Boost Active
          </h3>
          <p className="text-xs text-zinc-300 leading-relaxed font-sans">
            Your verified corporate email from <b className="text-white">{user.company}</b> elevates
            your listings and requests to the top of the search feed. You are
            100% immune from broker scrutiny.
          </p>
        </div>
      </div>

      {/* Habits & Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="p-6 rounded-2xl bg-[#121216] border border-white/[0.08] space-y-4">
          <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-400">
            Living Habits &amp; Preferences
          </h3>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs py-1.5 border-b border-white/[0.06]">
              <span className="text-zinc-400 font-medium">Dietary Preference:</span>
              <span className="font-bold text-white">Vegetarian Only 🥗</span>
            </div>
            <div className="flex items-center justify-between text-xs py-1.5 border-b border-white/[0.06]">
              <span className="text-zinc-400 font-medium">Smoking Policy:</span>
              <span className="font-bold text-white">Strictly Non-Smoker 🚭</span>
            </div>
            <div className="flex items-center justify-between text-xs py-1.5 border-b border-white/[0.06]">
              <span className="text-zinc-400 font-medium">Sleep Habit:</span>
              <span className="font-bold text-white">Early Bird (10pm - 6am) 🌅</span>
            </div>
            <div className="flex items-center justify-between text-xs py-1.5">
              <span className="text-zinc-400 font-medium">Monthly Target Budget:</span>
              {editing ? (
                <input
                  type="number"
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="w-28 px-2.5 py-1 text-xs border border-white/[0.12] bg-[#18181D] text-white rounded-lg font-mono font-bold focus:outline-none focus:border-[#F59E0B]"
                />
              ) : (
                <span className="font-bold text-[#F59E0B] font-mono">₹{budget.toLocaleString()}/mo</span>
              )}
            </div>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-[#121216] border border-white/[0.08] space-y-4">
          <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-400">
            About You &amp; Bio
          </h3>

          {editing ? (
            <textarea
              rows={4}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full p-3 text-xs rounded-xl border border-white/[0.12] bg-[#18181D] text-white font-medium focus:outline-none focus:border-[#F59E0B]"
            />
          ) : (
            <p className="text-xs text-zinc-300 leading-relaxed font-sans bg-white/[0.03] p-4 rounded-xl border border-white/[0.06]">
              &quot;{user.bio}&quot;
            </p>
          )}

          <div className="pt-2">
            <Link
              href="/verify-work"
              className="text-xs font-mono font-bold text-[#F59E0B] hover:text-[#FBBF24] flex items-center gap-1.5"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>UPDATE CORPORATE EMAIL OR COLLEGE ID</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
