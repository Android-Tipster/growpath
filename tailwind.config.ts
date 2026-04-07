import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "brand-dark": "#0f1a0f",
        "brand-green": "#4ade80",
        "brand-light": "#86efac",
        "brand-amber": "#fbbf24",
        "brand-text": "#f0fdf4",
        "brand-card": "#1a2e1a",
        "brand-border": "#2d4a2d",
      },
    },
  },
  plugins: [],
};
export default config;
