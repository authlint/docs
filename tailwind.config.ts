import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17383d",
        muted: "#687875",
        paper: "#fbf8f1",
        panel: "#e6f0ed",
        mist: "#edf5f0",
        sand: "#fff3d9",
        line: "#d9d3c8",
        lime: "#1d9aaa",
        signal: "#1d9aaa",
        warning: "#d29435",
        danger: "#d96d5f"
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
