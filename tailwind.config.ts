import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // KaamHub brand palette — Nepal-inspired
        crimson: {
          DEFAULT: "#C41E3A",
          deep: "#8B0000",
          50: "#FFF0F2",
          100: "#FFD6DC",
          500: "#C41E3A",
          600: "#A01830",
          700: "#8B0000",
        },
        gold: {
          DEFAULT: "#E8A020",
          light: "#F5C842",
          50: "#FFFBEB",
          100: "#FEF3C7",
          500: "#E8A020",
          600: "#D97706",
        },
        mountain: {
          DEFAULT: "#2C3E50",
          50: "#F0F4F8",
          100: "#D9E2EC",
          500: "#2C3E50",
          700: "#1A2533",
          900: "#0D1117",
        },
        earth: "#6B4226",
        snow: "#F8F4EF",
      },
      fontFamily: {
        sans: ["var(--font-nunito)", "sans-serif"],
        display: ["var(--font-yatra)", "serif"],
        nepali: ["var(--font-tiro)", "serif"],
      },
      borderRadius: {
        "4xl": "2rem",
      },
      boxShadow: {
        crimson: "0 6px 24px rgba(196,30,58,0.35)",
        gold: "0 6px 24px rgba(232,160,32,0.40)",
      },
    },
  },
  plugins: [],
};

export default config;
