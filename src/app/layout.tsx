import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PodMate",
  description: "Find your ideal flatmates and coliving pods with PodMate",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

