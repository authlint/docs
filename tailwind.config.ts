import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#102f46",
        muted: "#536b7b",
        paper: "#fffaf3",
        panel: "#d6ebf5",
        mist: "#d8f2e9",
        sand: "#ffe7d2",
        line: "#b9d2da",
        lime: "#087f78",
        signal: "#df5b4d",
        warning: "#d4862d",
        danger: "#c34f63"
      },
      fontFamily: {
        sans: ["var(--font-geist)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular", "monospace"]
      },
      boxShadow: {
        glow: "0 0 70px rgba(8, 127, 120, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
