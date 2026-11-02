import { ImageResponse } from "@vercel/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title") || "Private Room in Whitefield";
  const rent = searchParams.get("rent") || "₹12,000/mo";
  const company = searchParams.get("company") || "Capgemini";

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "space-between",
          backgroundColor: "#F8FAFC",
          padding: 60,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 16,
              background: "linear-gradient(to right, #0D9488, #10B981)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontWeight: 900,
              fontSize: 24,
            }}
          >
            P
          </div>
          <span style={{ fontSize: 32, fontWeight: 900, color: "#0F172A" }}>
            PodMate
          </span>
          <span
            style={{
              marginLeft: 16,
              padding: "6px 14px",
              borderRadius: 20,
              backgroundColor: "#ECFDF5",
              color: "#065F46",
              fontSize: 16,
              fontWeight: 700,
              border: "1px solid #A7F3D0",
            }}
          >
            0% Brokerage • Verified Flatmates
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div
            style={{
              fontSize: 20,
              color: "#D97706",
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: 1.5,
            }}
          >
            {company} Verified Flatmate
          </div>
          <div
            style={{
              fontSize: 48,
              fontWeight: 900,
              color: "#0F172A",
              maxWidth: 900,
              lineHeight: 1.2,
            }}
          >
            {title}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: "2px solid #E2E8F0",
            paddingTop: 30,
          }}
        >
          <div style={{ fontSize: 36, fontWeight: 900, color: "#0D9488" }}>
            {rent}
          </div>
          <div style={{ fontSize: 20, color: "#64748B", fontWeight: 600 }}>
            Whitefield, Bengaluru • Direct WhatsApp Unlock
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
