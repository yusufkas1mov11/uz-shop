/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#7000FF',
          light: '#8B3DFF',
          dark: '#5A00CC',
        },
        accent: '#FF5722',
        bg: '#F7F7FA',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 12px rgba(0,0,0,0.06)',
        hover: '0 8px 24px rgba(112,0,255,0.12)',
      },
    },
  },
  plugins: [],
}
