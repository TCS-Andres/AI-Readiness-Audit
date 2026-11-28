import type { Config } from "tailwindcss";

/**
 * Light theme matching itsandresdiaz.com/links: a warm dotted paper page,
 * white cards with soft borders, and navy hero panels with a brand aurora.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#1C192A",
          50: "#F4F3F7",
          100: "#EDECF1",
          200: "#D6D3DF",
          300: "#8B8797",
          400: "#4A4658",
          500: "#1C192A",
          600: "#171425",
          700: "#12101C",
          800: "#0E0C18",
        },
        orange: {
          DEFAULT: "#F28D3D",
          50: "#FFF6EE",
          100: "#FDE9D6",
          200: "#FBD0A6",
          300: "#F8B374",
          400: "#F5A157",
          500: "#F28D3D",
          600: "#D97A2C",
        },
        gold: {
          DEFAULT: "#FCDF09",
          500: "#FCDF09",
        },
        sky: {
          DEFAULT: "#2B69D8",
          500: "#2B69D8",
          600: "#2154B0",
        },
        cream: "#FAFAF7",
        paper: "#F4F3EF",
        line: "#E4E2EA",
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-body)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "8px",
        lg: "12px",
        xl: "16px",
        "2xl": "20px",
        "3xl": "28px",
      },
      boxShadow: {
        soft: "0 4px 24px rgba(28, 25, 42, 0.06)",
        elevated: "0 18px 48px rgba(28, 25, 42, 0.12)",
        glow: "0 0 0 1px rgba(242, 141, 61, 0.16), 0 10px 34px rgba(242, 141, 61, 0.22)",
        card: "0 4px 24px rgba(28, 25, 42, 0.06)",
      },
      backgroundImage: {
        "warm-gradient": "linear-gradient(110deg,#F28D3D 0%,#FCDF09 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
