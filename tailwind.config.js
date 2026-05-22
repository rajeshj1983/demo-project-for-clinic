/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './data/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        clinic: {
          50: '#eff8ff',
          100: '#dff0ff',
          500: '#1683d8',
          600: '#0c68b1',
          700: '#0a528e',
          900: '#083354',
        },
        mint: '#1fc7a6',
      },
      boxShadow: {
        soft: '0 18px 45px rgba(8, 51, 84, 0.12)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
