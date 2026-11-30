/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Oswald', 'Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          black: '#0A0A0C',
          surface: '#141418',
          red: '#DC2626',
          redDark: '#991B1B',
          yellow: '#FACC15',
          yellowDark: '#CA8A04',
        },
      },
    },
  },
  plugins: [],
};