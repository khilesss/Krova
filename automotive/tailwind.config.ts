import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#050505",
          900: "#0a0a0b",
          800: "#0f1011",
          700: "#141517",
          600: "#1b1c1f",
          500: "#25262a",
        },
        line: "rgba(255,255,255,0.08)",
        gold: {
          DEFAULT: "#c2a36b",
          soft: "#d8c296",
          deep: "#8f7547",
        },
        paper: "#f4f3ef",
        mist: "#a3a3a8",
        fog: "#6e6e74",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        house: "0.32em",
        wide2: "0.18em",
      },
      transitionTimingFunction: {
        house: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        sweep: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(220%)" },
        },
        pagein: {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "none" },
        },
        breathe: {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "0.9" },
        },
      },
      animation: {
        sweep: "sweep 9s cubic-bezier(0.22, 1, 0.36, 1) infinite",
        pagein: "pagein 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        breathe: "breathe 8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
