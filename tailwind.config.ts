import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#12172B",
          light: "#1C2340",
          soft: "#2A3355",
        },
        paper: "#FAF6EF",
        slate: {
          DEFAULT: "#5B6478",
          light: "#8B93A6",
        },
        signal: {
          DEFAULT: "#E8A33D",
          dark: "#C7822A",
        },
        vital: {
          good: "#3F7D6E",
          ok: "#C7822A",
          risk: "#B54834",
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
