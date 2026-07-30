import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#f0f3f8",
          100: "#d9e0ed",
          200: "#b3c1db",
          300: "#8da2c9",
          400: "#6783b7",
          500: "#1F3864",
          600: "#1a3056",
          700: "#152848",
          800: "#10203a",
          900: "#0b182c",
        },
        gold: {
          50: "#fdf8f0",
          100: "#f9ecd6",
          200: "#f3d9ad",
          300: "#edc684",
          400: "#e7b35b",
          500: "#C9A96E",
          600: "#b8985e",
          700: "#a7874e",
          800: "#96763e",
          900: "#85652e",
        },
        cream: "#FAFAF8",
        offwhite: "#F5F5F3",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;