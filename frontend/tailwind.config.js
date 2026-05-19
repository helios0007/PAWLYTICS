/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        teal: {
          400: "#7fd3ff",
          500: "#38bdf8",
          600: "#0ea5e9",
        },
        pawgreen:  "#34C759",
        pawyellow: "#FF9F0A",
        pawred:    "#FF453A",
        pawbg:     "#E9F1FF",
      },
      fontFamily: {
        sans: [
          "SF Pro Text",
          "SF Pro Display",
          "Inter",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
