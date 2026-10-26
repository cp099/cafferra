/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cafferra: {
          // Brand V2 Primary Palette
          teal: '#026E81',
          'teal-light': '#038CA4',
          'teal-soft': '#E6F3F5',
          'teal-dark': '#00474E',
          'teal-deep': '#003338',
          gold: '#FFDF5D',
          'gold-dark': '#8C7200',
          'gold-deep': '#665300',
          'gold-soft': '#FFFBEA',
          cream: '#F1F6DE',
          'cream-warm': '#E5ECD0',
          'cream-card': '#FFFFFF', // Pure white for crisp contrast against cream background
          'cream-surface': '#F5F8E8',
          taupe: '#36666B',
          'taupe-light': '#5A868B',
          // Backwards compatibility aliases mapped to V2
          forest: '#00474E',
          'forest-dark': '#003338',
          'forest-deep': '#002529',
          sage: '#026E81',
          'sage-light': '#038CA4',
          'sage-soft': '#E6F3F5',
        },
      },
      fontFamily: {
        display: ['"Akira Expanded"', 'sans-serif'],
        sans: ['"Manrope"', 'system-ui', 'sans-serif'],
        kannada: ['"Noto Sans Kannada"', '"Kannada Sangam MN"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'cafferra-soft': '0 4px 20px -2px rgba(0, 71, 78, 0.12), 0 2px 6px -1px rgba(0, 71, 78, 0.08)',
        'cafferra-card': '0 10px 30px -4px rgba(0, 71, 78, 0.15), 0 4px 10px -2px rgba(0, 71, 78, 0.08)',
        'cafferra-hover': '0 20px 40px -4px rgba(0, 71, 78, 0.20), 0 8px 16px -2px rgba(0, 71, 78, 0.10)',
        'cafferra-glow': '0 0 24px rgba(255, 223, 93, 0.40)',
        'cafferra-teal-glow': '0 0 24px rgba(2, 110, 129, 0.30)',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.25rem',
      },
      transitionTimingFunction: {
        'emil-out': 'cubic-bezier(0.23, 1, 0.32, 1)',
        'emil-in-out': 'cubic-bezier(0.77, 0, 0.175, 1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s cubic-bezier(0.23, 1, 0.32, 1) forwards',
        'steam': 'steam 3s ease-in-out infinite',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'spin-ultra-slow': 'spinSlow 90s linear infinite',
        'ambient-drift-1': 'ambientDrift1 24s ease-in-out infinite',
        'ambient-drift-2': 'ambientDrift2 28s ease-in-out infinite',
        'ambient-steam': 'ambientSteam 12s ease-in-out infinite',
        'ambient-float': 'ambientFloat 16s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        steam: {
          '0%, 100%': { transform: 'translateY(0) scale(1)', opacity: '0.4' },
          '50%': { transform: 'translateY(-8px) scale(1.05)', opacity: '0.8' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        spinSlow: {
          'from': { transform: 'rotate(0deg)' },
          'to': { transform: 'rotate(360deg)' },
        },
        ambientDrift1: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(-20px, 15px, 0)' },
        },
        ambientDrift2: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(18px, -18px, 0) scale(1.04)' },
        },
        ambientSteam: {
          '0%, 100%': { transform: 'translateY(0) scaleY(1)', opacity: '0.65' },
          '50%': { transform: 'translateY(-14px) scaleY(1.03)', opacity: '0.9' },
        },
        ambientFloat: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) rotate(0deg)' },
          '50%': { transform: 'translate3d(-8px, -12px, 0) rotate(-1.5deg)' },
        },
      },
    },
  },
  plugins: [],
};
