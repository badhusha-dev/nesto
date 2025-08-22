
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        coral: {
          500: '#FF6B35',
          600: '#E55A2E',
        }
      }
    },
  },
  plugins: [],
}
