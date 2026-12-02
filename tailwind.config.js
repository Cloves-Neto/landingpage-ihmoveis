/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Rethink Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          orange: '#FF6B00',
          'orange-hover': '#E05A00',
          yellow: '#FFB800',
          black: '#111111',
          'black-hover': '#1F1F1F',
          white: '#FFFFFF',
        },
      },
    },
  },
  plugins: [],
}
