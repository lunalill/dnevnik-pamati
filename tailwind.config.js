/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#224A34", dark: "#0E513A", light: "#386245", bg: "#E8F0EA" },
        accent: "#E8751A",
        danger: "#C94A43",
        canvas: "#FFFEFC",
        surface: "#FFFFFF",
        text: { main: "#1D2C42", muted: "#6B7571" },
        border: "#E5EBE7",
        mutedBg: "#F2F5F1",
      },
      fontFamily: {
        serif: ["Lora", "serif"],
        sans: ["Inter", "sans-serif"],
        hand: ["Caveat", "cursive"],
      },
      boxShadow: { card: "0 4px 20px rgba(29, 44, 66, 0.05)" },
      borderRadius: { 'sm-brand': '8px', 'md-brand': '12px', 'lg-brand': '16px', 'xl-brand': '20px', 'panel': '28px', 'capsule': '999px' },
    },
  },
  plugins: [],
};