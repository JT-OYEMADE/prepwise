import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#07070f",
        surface: "#0e0e1a",
        card: "#12121f",
        accent: "#7c6dfa",
        "accent-light": "#a99dff",
        success: "#4ade80",
        danger: "#f87171",
        warning: "#fbbf24",
        text: "#f0f0f8",
        muted: "#6b6b88",
        body: "#b0b0c8",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;

