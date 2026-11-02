import type { Metadata } from "next";
import "./globals.css";
import MobileBottomNav from "@/components/layout/MobileBottomNav";

export const metadata: Metadata = {
  title: "PodMate - Direct Verified Flatmates & Coliving Pods",
  description: "Find your ideal flatmates and coliving pods near Bangalore tech parks with 0% brokerage and verified corporate credentials.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased min-h-screen flex flex-col" suppressHydrationWarning>
        <div className="flex-1 pb-16 md:pb-0">{children}</div>
        <MobileBottomNav />
      </body>
    </html>
  );
}
