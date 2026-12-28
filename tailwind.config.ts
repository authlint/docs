import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#173a56",
        muted: "#4e6b7a",
        paper: "#fffaf2",
        panel: "#c9e8f1",
        mist: "#bfe8df",
        sand: "#ffdfb5",
        line: "#a4c4ca",
        lime: "#087f78",
        signal: "#d55b51",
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
