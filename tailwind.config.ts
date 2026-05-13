import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0B0F19",
        surface: "#11161F",
        elevated: "#161C28",
        line: "#1F2937",
        muted: "#94A3B8",
        accent: "#10B981",
        "accent-dim": "#059669",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "blink": "blink 1.1s steps(2, start) infinite",
      },
      keyframes: {
        fadeIn: { from: { opacity: "0", transform: "translateY(8px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        blink: { to: { visibility: "hidden" } },
      },
    },
  },
  plugins: [],
};

export default config;
