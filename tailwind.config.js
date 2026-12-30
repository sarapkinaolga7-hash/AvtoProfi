/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px rgba(0, 0, 0, 0.25)',
        lift: '0 20px 45px -15px rgba(0, 0, 0, 0.55)',
        brand: '0 12px 35px -8px rgba(249, 115, 22, 0.45)',
      },
      colors: {
        graphite: {
          950: '#0e1013',
          900: '#14171b',
          850: '#1a1e23',
          800: '#22272d',
          700: '#2d333b',
          600: '#3d454f',
        },
        brand: {
          400: '#ffa54d',
          500: '#f97316',
          600: '#ea580c',
        },
      },
    },
  },
  plugins: [],
};
