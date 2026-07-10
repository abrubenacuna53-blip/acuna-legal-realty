import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        black: {
          DEFAULT: "#080808",
          soft: "#111111",
        },
        charcoal: "#1A1A1A",
        gold: {
          DEFAULT: "#C8A45A",
          light: "#E2C47A",
          dark: "#9D7835",
        },
        offwhite: "#F6F4EF",
        "light-gray": "#E8E8E8",
        "text-gray": "#A8A8A8",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      transitionDuration: {
        250: "250ms",
        400: "400ms",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "gold-line": {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
        "gold-line": "gold-line 0.8s ease-out forwards",
      },
      boxShadow: {
        gold: "0 0 0 1px rgba(200, 164, 90, 0.35)",
        "gold-lg": "0 10px 40px -10px rgba(200, 164, 90, 0.25)",
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};

export default config;
