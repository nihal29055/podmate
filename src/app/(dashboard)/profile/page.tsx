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
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            My Verified Profile
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Your credentials and roommate compatibility profile.
          </p>
        </div>

        {editing ? (
          <button
            onClick={handleSave}
            className="px-5 py-2.5 rounded-full bg-mercury-600 text-white font-bold text-xs shadow-md shadow-mercury-500/20 hover:bg-mercury-700 flex items-center gap-1.5"
          >
            <Save className="w-4 h-4" />
            <span>Save Profile</span>
          </button>
        ) : (
          <button
            onClick={() => setEditing(true)}
            className="px-4 py-2 rounded-full border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 flex items-center gap-1.5"
          >
            <Edit className="w-4 h-4" />
            <span>Edit Habits</span>
          </button>
        )}
      </div>

      {savedNotice && (
        <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Profile changes saved successfully!</span>
        </div>
      )}

      {/* Profile Card Header */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
        <div className="relative">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md"
          />
          <span className="absolute bottom-0 right-0 w-5 h-5 bg-mercury-500 text-white rounded-full border-2 border-white flex items-center justify-center text-[10px] font-black">
            ✓
          </span>
        </div>

        <div className="space-y-2 flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-black text-slate-900">{user.name}</h2>
              <div className="text-xs text-slate-500 font-medium">{user.role}</div>
            </div>
            <div className="flex items-center gap-2">
              <VerificationBadge type="corporate" companyOrCollege={user.company} size="md" />
              <VerificationBadge type="linkedin" size="md" />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-mercury-600" />
              {user.email}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-mercury-600" />
              Whitefield (ITPL corridor)
            </span>
          </div>
        </div>
      </div>

      {/* Sun (1) Gold Boost Card */}
      <div className="p-5 rounded-3xl bg-sun-50 border border-sun-200 flex items-start gap-3.5">
        <div className="w-10 h-10 rounded-2xl bg-sun-500 text-white flex items-center justify-center flex-shrink-0 shadow-xs">
          <Sparkles className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <h3 className="text-sm font-extrabold text-sun-900">
            Sun (1) Premium Verification Status: 3.5x Match Boost Active
          </h3>
          <p className="text-xs text-sun-800 leading-relaxed font-normal">
            Your verified corporate email from <b>{user.company}</b> elevates
            your listings and requests to the top of the search feed. You are
            100% immune from broker scrutiny.
          </p>
        </div>
      </div>

      {/* Habits & Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Living Habits &amp; Preferences
          </h3>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs py-1 border-b border-slate-100">
              <span className="text-slate-500 font-medium">Dietary Preference:</span>
              <span className="font-bold text-slate-800">Vegetarian Only 🥗</span>
            </div>
            <div className="flex items-center justify-between text-xs py-1 border-b border-slate-100">
              <span className="text-slate-500 font-medium">Smoking Policy:</span>
              <span className="font-bold text-slate-800">Strictly Non-Smoker 🚭</span>
            </div>
            <div className="flex items-center justify-between text-xs py-1 border-b border-slate-100">
              <span className="text-slate-500 font-medium">Sleep Habit:</span>
              <span className="font-bold text-slate-800">Early Bird (10pm - 6am) 🌅</span>
            </div>
            <div className="flex items-center justify-between text-xs py-1">
              <span className="text-slate-500 font-medium">Monthly Target Budget:</span>
              {editing ? (
                <input
                  type="number"
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="w-28 px-2 py-1 text-xs border rounded-lg font-bold"
                />
              ) : (
                <span className="font-bold text-mercury-600">₹{budget.toLocaleString()}/mo</span>
              )}
            </div>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            About You &amp; Bio
          </h3>

          {editing ? (
            <textarea
              rows={4}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full p-3 text-xs rounded-xl border border-slate-200 bg-moon-pure font-medium"
            />
          ) : (
            <p className="text-xs text-slate-600 leading-relaxed font-normal bg-slate-50 p-4 rounded-2xl border border-slate-100">
              &quot;{user.bio}&quot;
            </p>
          )}

          <div className="pt-2">
            <Link
              href="/verify-work"
              className="text-xs font-bold text-mercury-600 hover:text-mercury-700 flex items-center gap-1"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Update Corporate Email or College ID</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
