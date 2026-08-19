import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#120B10",
          light: "#13121A",
          soft: "#A45A7C",
        },
        paper: "#EDEDED",
        slate: {
          DEFAULT: "#B2B3BD",
          light: "#B2B3BD",
        },
        signal: {
          DEFAULT: "#E2438F",
          dark: "#6F3E74",
        },
        vital: {
          good: "#E2438F",
          ok: "#A45A7C",
          risk: "#6F3E74",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
