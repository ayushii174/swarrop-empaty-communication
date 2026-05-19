/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#f0f4ff',
          100: '#e0eaff',
          200: '#c7d7fd',
          300: '#a5bcfb',
          400: '#8098f7',
          500: '#6270f0',
          600: '#4f53e4',
          700: '#4040cb',
          800: '#3535a3',
          900: '#2f3180',
        },
        violet: {
          50: '#f5f0ff',
          100: '#ede0ff',
          200: '#dcc5ff',
          300: '#c59cff',
          400: '#aa6bff',
          500: '#9345f8',
          600: '#7e27e9',
          700: '#6b1dce',
          800: '#591ca8',
          900: '#491a87',
        },
        pastel: {
          blue: '#dbeafe',
          purple: '#ede9fe',
          pink: '#fce7f3',
          green: '#d1fae5',
          yellow: '#fef3c7',
          red: '#fee2e2',
        },
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      boxShadow: {
        soft: '0 4px 24px rgba(98, 112, 240, 0.10)',
        glow: '0 0 24px rgba(147, 69, 248, 0.20)',
        card: '0 2px 16px rgba(30, 30, 80, 0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'pulse-slow': 'pulse 3s infinite',
        float: 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
};
