import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)"],
        display: ["var(--font-poppins)"],
      },
      colors: {
        brand: {
          primary: "#0D2C4D",       // Navy Blue
          accent: "#D97706",        // Burnt Orange
          light: "#F4F6F8",         // Light Gray
          dark: "#1F2937",          // Charcoal Gray
        },
      },
    },
  },
  plugins: [],
};
export default config;
