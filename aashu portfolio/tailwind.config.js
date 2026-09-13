/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#faf7f2',
          100: '#f6f0e8',
          200: '#eee5da',
          300: '#dfd4c4',
        },
        dark: {
          900: '#0e0f12',
          800: '#14151a',
          700: '#1c1e24',
          600: '#252830',
        },
        brand: {
          DEFAULT: '#3bb18c',
          hover: '#339e7c',
          light: '#e6f7f1',
          dark: '#2d876a',
          accent: '#2ebd8a',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        hero: ['Montserrat', 'Outfit', 'sans-serif'],
        display: ['Outfit', 'Montserrat', 'sans-serif'],
        handwriting: ['Caveat', 'Kalam', 'cursive'],
        serif: ['Instrument Serif', 'Playfair Display', 'serif'],
      },
      boxShadow: {
        'sketch': '3px 3px 0px rgba(0, 0, 0, 0.9)',
        'sketch-dark': '3px 3px 0px rgba(255, 255, 255, 0.9)',
        'sketch-sm': '2px 2px 0px rgba(0, 0, 0, 0.85)',
        'sketch-green': '3px 3px 0px #3bb18c',
      }
    },
  },
  plugins: [],
}
