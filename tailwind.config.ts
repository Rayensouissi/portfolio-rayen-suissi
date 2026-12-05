import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        // Premium Blue Palette
        alabaster: "#F7F9FC",
        anthracite: "#0B1530",
        obsidian: "#060B1A",
        navy: {
          900: "#0A1330",
          950: "#060B1A",
        },
        brand: {
          50: "#EEF4FF",
          100: "#DCE7FF",
          200: "#BCD0FF",
          300: "#8DAFFF",
          400: "#5A86FB",
          500: "#3563F0",
          600: "#2148D6",
          700: "#1B39AD",
          800: "#1C3389",
          900: "#1C2F6D",
          950: "#121C42",
        },
      },
      animation: {
        "pulse-soft": "pulse-soft 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 3s ease-in-out infinite",
      },
      keyframes: {
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
      boxShadow: {
        "soft": "0 2px 8px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.06)",
        "soft-lg": "0 8px 24px rgba(0, 0, 0, 0.08), 0 2px 8px rgba(0, 0, 0, 0.04)",
        "glow": "0 0 24px rgba(53, 99, 240, 0.25)",
        "glow-lg": "0 10px 40px -10px rgba(33, 72, 214, 0.45)",
      },
    },
  },
  plugins: [],
};

export default config;
