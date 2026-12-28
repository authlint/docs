import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1b4146",
        muted: "#55716f",
        paper: "#fbfaf5",
        panel: "#dceeea",
        mist: "#e8f4f1",
        sand: "#fff0d2",
        line: "#c7d9d2",
        lime: "#0e94a5",
        signal: "#0e94a5",
        warning: "#c87a27",
        danger: "#c95f57"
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
