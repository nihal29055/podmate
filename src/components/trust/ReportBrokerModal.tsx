"use client";

import React, { useState } from "react";
import { AlertTriangle, X, ShieldAlert, CheckCircle2 } from "lucide-react";

interface ReportBrokerModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetUser?: string;
}

export default function ReportBrokerModal({
  isOpen,
  onClose,
  targetUser = "User",
}: ReportBrokerModalProps) {
  if (!isOpen) return null;

  const [reason, setReason] = useState("asking-brokerage");
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mb-4">
          <ShieldAlert className="w-6 h-6" />
        </div>

        <h3 className="text-base font-black text-slate-900 mb-1">
          Report Broker or Scammer
        </h3>
        <p className="text-xs text-slate-500 mb-4 leading-relaxed">
          PodMate maintains an absolute 0-broker policy. If {targetUser} is charging brokerage or acting as an unregistered broker, let us know.
        </p>

        {submitted ? (
          <div className="py-6 text-center space-y-2">
            <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto animate-bounce" />
            <div className="text-xs font-bold text-slate-900">
              Report Submitted Successfully
            </div>
            <div className="text-[11px] text-slate-500">
              Our safety team is reviewing and will block this account within 15 minutes.
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Reason for Report
              </label>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white font-medium"
              >
                <option value="asking-brokerage">Asking for Brokerage / Commission fee</option>
                <option value="upfront-deposit">Demanding Advance Token before Viewing</option>
                <option value="fake-profile">Fake Photos or Misleading Location</option>
                <option value="unprofessional">Unprofessional or Inappropriate Behavior</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Additional Details (Optional)
              </label>
              <textarea
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                rows={3}
                placeholder="Share any phone number, chat screenshots, or details..."
                className="w-full p-2.5 text-xs rounded-xl border border-slate-200 font-medium focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>

            <div className="pt-2 space-y-2">
              <button
                type="submit"
                className="w-full py-2.5 rounded-full bg-rose-600 text-white font-bold text-xs hover:bg-rose-700 shadow-sm transition-colors"
              >
                Submit Report &amp; Block
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2 rounded-full border border-slate-200 text-slate-600 text-xs font-semibold hover:bg-slate-50"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

