import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#12313b",
        muted: "#5f7478",
        panel: "#eaf6f6",
        line: "#c7dfe1",
        lime: "#08a6bb",
        signal: "#08a6bb",
        warning: "#b77a14",
        danger: "#c4574b"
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
