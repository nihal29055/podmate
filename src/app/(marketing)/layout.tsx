import React from "react";

export const metadata = {
  title: "PodMate - Verified Coliving & Flatmate Matching",
  description: "Direct peer-to-peer flatmate matching for tech professionals in Bengaluru with 0% brokerage.",
};

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="min-h-screen flex flex-col">{children}</div>;
}
