import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#f3f7ff",
        muted: "#93a2bd",
        panel: "#111a2e",
        line: "#243450",
        lime: "#8ad7ff",
        warning: "#ffbd78",
        danger: "#ff8585"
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
