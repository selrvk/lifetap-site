import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0a2a26",
          soft: "#0d332f",
          deep: "#061715",
        },
        surface: {
          DEFAULT: "#0e2f2a",
          hover: "#123a34",
        },
        teal: {
          DEFAULT: "#15645a",
          bright: "#1f8a7c",
        },
        mint: {
          DEFAULT: "#f0fdf8",
          soft: "#e3f7ee",
          accent: "#7ce0c9",
          pale: "#bdf3df",
        },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      borderRadius: {
        xl2: "18px",
        xl3: "28px",
      },
      boxShadow: {
        sm2: "0 1px 2px rgba(0,0,0,.2), 0 2px 8px rgba(0,0,0,.15)",
        md2: "0 6px 24px rgba(0,0,0,.28), 0 1px 2px rgba(0,0,0,.2)",
        lg2: "0 30px 60px -20px rgba(0,0,0,.55), 0 18px 36px -18px rgba(0,0,0,.4)",
      },
      keyframes: {
        pulseDot: {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.4)", opacity: ".6" },
        },
        ripple: {
          "0%": { transform: "scale(.2)", opacity: "0" },
          "10%": { opacity: ".9" },
          "100%": { transform: "scale(1.05)", opacity: "0" },
        },
        breathe: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.03)" },
        },
        spinSlow: {
          to: { transform: "rotate(360deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        scanPulse: {
          "0%": { boxShadow: "0 0 0 0 rgba(31,138,124,.45), 0 0 0 0 rgba(31,138,124,.3)" },
          "70%": { boxShadow: "0 0 0 28px rgba(31,138,124,0), 0 0 0 56px rgba(31,138,124,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(31,138,124,0)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(28px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        pulseDot: "pulseDot 2.4s cubic-bezier(.22,1,.36,1) infinite",
        ripple: "ripple 4s linear infinite",
        breathe: "breathe 4s cubic-bezier(.22,1,.36,1) infinite",
        spinSlow: "spinSlow 18s linear infinite",
        spinSlower: "spinSlow 30s linear infinite",
        float: "float 6s cubic-bezier(.22,1,.36,1) infinite",
        scanPulse: "scanPulse 2.4s cubic-bezier(.22,1,.36,1) infinite",
      },
    },
  },
  plugins: [],
};
export default config;
