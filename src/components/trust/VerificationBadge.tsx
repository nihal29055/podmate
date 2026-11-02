"use client";

import React from "react";
import { ShieldCheck, CheckCircle2, Briefcase, GraduationCap } from "lucide-react";

interface VerificationBadgeProps {
  type?: "corporate" | "linkedin" | "student" | "verified";
  companyOrCollege?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export default function VerificationBadge({
  type = "corporate",
  companyOrCollege = "Capgemini",
  className = "",
  size = "sm",
}: VerificationBadgeProps) {
  const isSm = size === "sm";

  if (type === "linkedin") {
    return (
      <span
        className={`inline-flex items-center gap-1 font-bold rounded-full bg-[#0a66c2]/10 text-[#0a66c2] border border-[#0a66c2]/20 ${
          isSm ? "text-[10px] px-2 py-0.5" : "text-xs px-2.5 py-1"
        } ${className}`}
      >
        <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28" />
        </svg>
        <span>LinkedIn Verified</span>
      </span>
    );
  }

  if (type === "student") {
    return (
      <span
        className={`inline-flex items-center gap-1 font-bold rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 ${
          isSm ? "text-[10px] px-2 py-0.5" : "text-xs px-2.5 py-1"
        } ${className}`}
      >
        <GraduationCap className="w-3 h-3 text-indigo-600" />
        <span>{companyOrCollege} Verified</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1 font-bold rounded-full bg-sky-50 text-sky-800 border border-sky-200 ${
        isSm ? "text-[10px] px-2 py-0.5" : "text-xs px-2.5 py-1"
      } ${className}`}
    >
      <CheckCircle2 className="w-3 h-3 text-sky-600" />
      <span>{companyOrCollege} Verified ✓</span>
    </span>
  );
}

