/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["DM Sans", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "#1b1e19",
        paper: "#f5f3ed",
        lime: "#d4f568",
        muted: "#6d7067",
        brand: {
          50: "#f4f8e9",
          100: "#eaf2d6",
          500: "#b1d649",
          600: "#8fb52e",
          700: "#63820f",
        },
      },
      boxShadow: {
        card: "0 12px 35px rgba(29, 48, 85, 0.07)",
        lift: "0 20px 50px rgba(29, 48, 85, 0.13)",
      },
    },
  },
  plugins: [],
};
