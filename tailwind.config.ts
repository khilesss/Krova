import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        noir: {
          DEFAULT: "#0a0a0a",
          soft: "#101010",
          panel: "#15140f",
          raised: "#1b1912",
        },
        gold: {
          DEFAULT: "#d4af37",
          light: "#f3d27a",
          bright: "#f6dd97",
          deep: "#a9842a",
        },
        cream: "#f4ecd9",
        ash: "#9b937f",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        luxe: "0.42em",
        wide2: "0.24em",
      },
      backgroundImage: {
        "gold-grad":
          "linear-gradient(135deg, #f3d27a 0%, #d4af37 45%, #a9842a 100%)",
        "noir-fade":
          "radial-gradient(110% 80% at 50% -10%, rgba(212,175,55,0.10), transparent 55%)",
      },
      boxShadow: {
        gold: "0 18px 50px -20px rgba(212,175,55,0.55)",
        "gold-sm": "0 8px 30px -12px rgba(212,175,55,0.45)",
        card: "0 30px 70px -35px rgba(0,0,0,0.9)",
      },
      keyframes: {
        shimmer: {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-18px)" },
        },
        marquee: {
          to: { transform: "translateX(-50%)" },
        },
        spinslow: {
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        shimmer: "shimmer 7s ease-in-out infinite",
        floaty: "floaty 6s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
        spinslow: "spinslow 26s linear infinite",
      },
      transitionTimingFunction: {
        luxe: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
