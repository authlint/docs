import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#263746",
        muted: "#6a747c",
        paper: "#fffaf4",
        panel: "#dce8e7",
        mist: "#e5f0ec",
        sand: "#f4dfbe",
        line: "#d8c9bb",
        lime: "#287d82",
        signal: "#d46d57",
        warning: "#c47b35",
        danger: "#b65558"
      },
      fontFamily: {
        sans: ["var(--font-geist)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular", "monospace"]
      },
      boxShadow: {
        glow: "0 0 70px rgba(201, 243, 106, 0.09)"
      }
    }
  },
  plugins: []
};

export default config;
