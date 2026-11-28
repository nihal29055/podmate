import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Plus Jakarta Sans'", "sans-serif"],
        sans: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        obsidian: {
          DEFAULT: "#09090B",
          surface: "#121216",
          border: "rgba(255, 255, 255, 0.08)",
          hover: "rgba(255, 255, 255, 0.25)",
        },
        alabaster: {
          DEFAULT: "#F8F9FA",
          card: "#FFFFFF",
          border: "#E5E7EB",
          muted: "#4B5563",
        },
        amberAccent: {
          light: "#FBBF24",
          DEFAULT: "#F59E0B",
          dark: "#EA580C",
        },
        // Moon (2) - Pearl White / Clean Off-White Backgrounds & Surfaces
        moon: {
          DEFAULT: "#F8FAFC",
          pure: "#FFFFFF",
          subtle: "#F1F5F9",
          border: "#E2E8F0",
          card: "#FFFFFF",
        },
        // Mercury (5) - Emerald Green & Mint-Teal (Trust, Verification, CTAs)
        mercury: {
          50: "#ECFDF5",
          100: "#D1FAE5",
          200: "#A7F3D0",
          300: "#6EE7B7",
          400: "#34D399",
          500: "#10B981", // Emerald Green
          600: "#0D9488", // Mint-Teal
          700: "#047857",
          800: "#065F46",
          900: "#064E3B",
          primary: "#0D9488",
          emerald: "#10B981",
        },
        // Sun (1) - Warm Gold & Amber (Highlights, Boosts, Top Match Badges)
        sun: {
          50: "#FFFBEB",
          100: "#FEF3C7",
          200: "#FDE68A",
          300: "#FCD34D",
          400: "#FBBF24",
          500: "#F59E0B", // Warm Gold / Amber
          600: "#D97706",
          700: "#B45309",
          badge: "#F59E0B",
          soft: "#FEF3C7",
        },
        brand: {
          50: "#ECFDF5",
          100: "#D1FAE5",
          200: "#A7F3D0",
          300: "#6EE7B7",
          400: "#34D399",
          500: "#10B981",
          600: "#0D9488",
          700: "#0F766E",
          800: "#115E59",
          900: "#134E4A",
          primary: "#0D9488",
          secondary: "#10B981",
          gold: "#F59E0B",
        },
      },
    },
  },
  plugins: [],
};

export default config;
