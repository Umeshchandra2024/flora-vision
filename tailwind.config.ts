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
        flora: {
          bg: "#060B08",
          bgAlt: "#0B130B",
          surface: "#101A10",
          surfaceMuted: "#162016",
          accent: "#9FE870",
          accentMuted: "#7FC25A",
          gold: "#F2B600",
          mist: "#DCE7DA",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-playfair)", "Georgia", "serif"],
      },
      boxShadow: {
        glow: "0 0 100px rgba(159, 232, 112, 0.18)",
        card: "0 24px 48px rgba(0, 0, 0, 0.45)",
        accent: "0 18px 35px rgba(159, 232, 112, 0.25)",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
