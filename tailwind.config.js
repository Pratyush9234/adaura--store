/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#FAF8F5",
        obsidian: "#161616",
        champagne: "#C6A46C",
        "champagne-deep": "#A48148",
        sand: "#EFEAE1",
        "warm-border": "#E5DDD0"
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
