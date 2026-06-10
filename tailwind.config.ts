import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#1C192A",
          600: "#171425",
          700: "#13101E",
          800: "#0E0C18",
        },
        orange: {
          DEFAULT: "#F28D3D",
          400: "#F5A157",
          500: "#F28D3D",
          600: "#D67A2C",
        },
        gold: {
          DEFAULT: "#FCDF09",
          500: "#FCDF09",
        },
        sky: {
          DEFAULT: "#2B69D8",
          500: "#2B69D8",
        },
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
        glow: "0 0 0 1px rgba(242, 141, 61, 0.18), 0 8px 32px rgba(242, 141, 61, 0.22)",
        card: "0 4px 24px rgba(14, 12, 24, 0.45)",
      },
    },
  },
  plugins: [],
};

export default config;
