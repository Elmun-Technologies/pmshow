import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Oltin — asosiy urg'u rangi (prezentatsiya uslubi)
        gold: {
          DEFAULT: "#c9a24b",
          light: "#e4c77e",
          soft: "#d9bc77",
          dark: "#a8842f",
        },
        // "brand" = gold (mavjud klasslar bilan moslik uchun)
        brand: {
          DEFAULT: "#c9a24b",
          light: "#e4c77e",
          dark: "#a8842f",
        },
        // Qora-navy fon va yuzalar
        ink: {
          DEFAULT: "#0c0c11",
          soft: "#101017",
          card: "#16161f",
          raise: "#1c1c27",
          border: "#2a2a36",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) both",
        "fade-in": "fade-in 1s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
