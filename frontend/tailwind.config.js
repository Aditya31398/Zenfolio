/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#3988ef",
        "background-light": "#f6f7f8",
        "background-dark": "#101822",
        "sage": "#789478",
        "soft-sage": "#D2E3C8",
        "neutral-sage": "#739072",
        "coral": "#f08080",
        "secondary": "#E67E7E"
      },
      fontFamily: {
        "display": ["Manrope", "Outfit", "sans-serif"],
        "body": ["Manrope", "DM Sans", "sans-serif"]
      },
      borderRadius: {"DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px"},
    },
  },
  plugins: [],
}
