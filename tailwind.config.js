/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        emeraldDeep: '#06281E',
        emeraldCard: '#0A3528',
        emeraldLight: '#124938',
        limeAuria: '#D5FB72',
        limeHover: '#C4F053',
        creamSurface: '#F6F7F2',
        creamCard: '#EFEFE8',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'sans-serif'],
      },
      boxShadow: {
        phone: '0 30px 70px -15px rgba(2, 18, 13, 0.75), 0 0 0 1px rgba(213, 251, 114, 0.15)',
        'lime-glow': '0 10px 30px -5px rgba(213, 251, 114, 0.35)',
      },
    },
  },
  plugins: [],
};