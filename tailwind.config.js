/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        rsiblue: {
          50: '#f4f8ff',
          100: '#e6f0ff',
          500: '#1f75ff',   // primary blue (adjust)
          700: '#145bd6',
        }
      }
    },
  },
  plugins: [],
}