/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0B1220',
        surface: '#121B2E',
        surface2: '#182640',
        reagent: {
          DEFAULT: '#00C2A8',
          dim: '#0A8C79',
        },
        flame: {
          DEFAULT: '#F5A623',
          dim: '#C97F12',
        },
        paper: '#EDEFF4',
        muted: '#8B96AC',
        line: 'rgba(237,239,244,0.09)',
        danger: '#FF5D5D',
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      backgroundImage: {
        'grid-fade': 'linear-gradient(180deg, rgba(0,194,168,0.08) 0%, rgba(11,18,32,0) 60%)',
      },
      keyframes: {
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        rise: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 0 rgba(0,194,168,0)' },
          '50%': { boxShadow: '0 0 24px rgba(0,194,168,0.25)' },
        },
      },
      animation: {
        blink: 'blink 1s step-end infinite',
        rise: 'rise 0.6s ease-out both',
        glow: 'glow 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
