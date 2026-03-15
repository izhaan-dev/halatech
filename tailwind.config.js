/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#edf5f5',
          100: '#d2e6e5',
          200: '#a7ccca',
          300: '#78afac',
          400: '#4f938f',
          500: '#357975',
          600: '#285f5c',
          700: '#1f4a47',
          800: '#183b39',
          900: '#112d2c',
        },
      },
      boxShadow: {
        soft: '0 10px 30px -18px rgba(15, 23, 42, 0.28)',
      },
    },
  },
  plugins: [],
}

