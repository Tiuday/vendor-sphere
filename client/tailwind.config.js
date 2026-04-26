/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        orange: {
          DEFAULT: '#FF6B00',
          light: '#FF8C38',
          pale: '#FFF4EC',
          deep: '#CC5500',
        },
        dark: '#1A0A00',
        'off-white': '#FFF9F5',
        'gray-custom': '#6B5C52',
        'gray-light': '#F5EDE6',
      },
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        outfit: ['Outfit', 'sans-serif'],
      },
      boxShadow: {
        orange: '0 4px 24px rgba(255,107,0,0.18)',
        'orange-lg': '0 8px 40px rgba(255,107,0,0.25)',
        card: '0 2px 16px rgba(26,10,0,0.08)',
        'card-hover': '0 8px 32px rgba(26,10,0,0.14)',
      },
      animation: {
        ticker: 'ticker 30s linear infinite',
        'pulse-dot': 'pulseDot 1.5s ease-in-out infinite',
      },
      keyframes: {
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pulseDot: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(255,107,0,0.5)' },
          '50%': { boxShadow: '0 0 0 8px rgba(255,107,0,0)' },
        },
      },
    },
  },
  plugins: [],
};
