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
        navy: "#071A2D",
        ocean: "#0E7490",
        sand: "#F4E7D3",
        cloud: "#FAFAF7",
        sunset: "#F97316",
        charcoal: "#1F2933",
        muted: "#6B7280",
        mist: "#E5E7EB",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "serif"],
        sans: ["var(--font-body)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 24px 70px rgba(7, 26, 45, 0.12)",
        glow: "0 18px 48px rgba(249, 115, 22, 0.26)",
      },
      borderRadius: {
        card: "1.75rem",
      },
      opacity: {
        3: "0.03",
        8: "0.08",
        12: "0.12",
        14: "0.14",
        15: "0.15",
        16: "0.16",
        18: "0.18",
        22: "0.22",
        35: "0.35",
        45: "0.45",
        54: "0.54",
        56: "0.56",
        58: "0.58",
        64: "0.64",
        66: "0.66",
        68: "0.68",
        72: "0.72",
        74: "0.74",
        76: "0.76",
        78: "0.78",
        82: "0.82",
        88: "0.88",
        92: "0.92",
      },
    },
  },
  plugins: [],
};

export default config;
