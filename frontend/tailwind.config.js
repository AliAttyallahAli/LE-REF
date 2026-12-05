/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0F2C59",     // bleu profond
        secondary: "#C9A227",   // or
        accent: "#D7263D",      // rouge
        light: "#F5F7FA",
        dark: "#0A1A33",
      },
      fontFamily: {
        sans: ["Poppins", "system-ui", "sans-serif"],
        serif: ["Merriweather", "serif"],
      },
    },
  },
  plugins: [],
}