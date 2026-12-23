/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        sindoor: {
          DEFAULT: "#3E0813",
          deep: "#26040B",
          velvet: "#4D0D1B"
        },
        parchment: {
          DEFAULT: "#FAF2E4",
          warm: "#EFE3CC",
          muted: "#E2D0B1"
        },
        gold: {
          DEFAULT: "#C9A24D",
          light: "#F4DC9A",
          mid: "#D7B463",
          deep: "#8E6924"
        },
        pichwai: "#174334",
        ink: "#231513"
      },
      fontFamily: {
        display: ['"Cinzel Decorative"', '"Cormorant Garamond"', "serif"],
        editorial: ['"Cormorant Garamond"', "Georgia", "serif"],
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        script: ['"Great Vibes"', '"Cormorant Garamond"', "cursive"],
        devanagari: ['"Noto Serif Devanagari"', "serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
