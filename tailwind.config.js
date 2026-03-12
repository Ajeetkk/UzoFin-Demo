/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: '#000000',
          dark: '#0A0A0A',
          gray: '#9CA3AF',
          lightgray: '#D1D5DB',
          purple: '#A855F7',
          pink: '#EC4899',
          blue: '#3B82F6',
          green: '#10B981',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-text': 'linear-gradient(90deg, #A855F7 0%, #3B82F6 100%)',
        'gradient-brand': 'linear-gradient(90deg, #A855F7 0%, #EC4899 50%, #F97316 100%)',
      }
    },
  },
  plugins: [],
}
