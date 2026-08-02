import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#f5f5f2",
        muted: "#969791",
        panel: "#151613",
        line: "#292b26",
        lime: "#c9f36a",
        warning: "#ffb86b",
        danger: "#ff7d7d"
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
