import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        white: "#FFFFFF",
        ink: "#0A0A0A",
        green: {
          DEFAULT: "#22C55E",
          dark: "#15803D",
        },
        gray: {
          DEFAULT: "#F5F7F6",
        },
        line: "rgba(10,10,10,0.08)",
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
      },
      fontSize: {
        h1: ["clamp(2.5rem, 5.5vw, 4.5rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        h2: ["clamp(1.9rem, 3.5vw, 2.75rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
      },
      borderColor: {
        DEFAULT: "rgba(10,10,10,0.08)",
      },
      boxShadow: {
        card: "0 4px 24px rgba(10,10,10,0.06)",
        "card-hover": "0 12px 32px rgba(10,10,10,0.10)",
      },
      keyframes: {
        "fade-rise": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
