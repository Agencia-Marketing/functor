import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0a0a0a",
        accent: "#2f5fff",
        "accent-dark": "#1f47d6",
        muted: "#6b7280",
        line: "#e8e8ec",
        paper: "#fafafa",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        brand: "0.35em",
      },
    },
  },
  plugins: [],
};

export default config;
