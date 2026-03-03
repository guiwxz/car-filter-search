/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#fff4f0',
          100: '#ffe4d9',
          400: '#ff6b3d',
          500: '#e8522a',
          600: '#c93d1a',
          700: '#a82e10',
        },
        surface: {
          900: '#131210',
          950: '#0c0b09',
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.3s ease forwards',
        'fade-in': 'fadeIn 0.2s ease forwards',
        'pulse-dot': 'pulseDot 1.4s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        pulseDot: {
          '0%, 80%, 100%': { transform: 'scale(0.7)', opacity: '0.4' },
          '40%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
