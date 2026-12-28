import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#233b52",
        muted: "#5d6f7d",
        paper: "#fbfaf7",
        panel: "#dcebf2",
        mist: "#dff2ed",
        sand: "#f8e1c5",
        line: "#c8d9de",
        lime: "#197e7a",
        signal: "#d45b4d",
        warning: "#c7772f",
        danger: "#b24d5d"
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
