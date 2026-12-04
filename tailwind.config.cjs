/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/components/**/*.{js,jsx}',
    './src/pages/**/*.{js,jsx}',
    './src/sections/**/*.{js,jsx}',
    './src/hooks/**/*.{js,jsx}',
    './src/game-studio/**/*.{js,jsx}',
    './src/main.jsx',
    './src/App.jsx',
  ],
  theme: {
    extend: {
      colors: {
        // Xlerion v2 design system (Game Studio lineamiento)
        void: 'rgb(10 10 11 / <alpha-value>)',
        coal: 'rgb(17 17 19 / <alpha-value>)',
        graphite: 'rgb(25 25 29 / <alpha-value>)',
        ash: 'rgb(42 42 48 / <alpha-value>)',
        smoke: 'rgb(139 139 148 / <alpha-value>)',
        paper: 'rgb(241 240 234 / <alpha-value>)',
        bone: 'rgb(230 228 219 / <alpha-value>)',
        ink: 'rgb(12 12 14 / <alpha-value>)',
        volt: 'rgb(0 233 250 / <alpha-value>)',
        'volt-deep': 'rgb(0 199 214 / <alpha-value>)',
        ember: 'rgb(255 90 54 / <alpha-value>)',
        amber: 'rgb(255 181 71 / <alpha-value>)',
        live: 'rgb(74 222 128 / <alpha-value>)',
        rule: 'var(--rule)',
        fg: 'var(--ink)',
        primary: {
          DEFAULT: '#00e9fa',
          dark: '#00b8c9',
          light: '#33edfb',
          50: 'rgba(0, 233, 250, 0.05)',
          100: 'rgba(0, 233, 250, 0.1)',
          200: 'rgba(0, 233, 250, 0.2)',
          300: 'rgba(0, 233, 250, 0.3)',
          400: 'rgba(0, 233, 250, 0.4)',
          500: 'rgba(0, 233, 250, 0.5)',
        },
        secondary: {
          DEFAULT: '#111113',
          light: '#19191d',
          dark: '#0a0a0b',
        },
        accent: {
          DEFAULT: '#e94560',
          light: '#ff6b81',
        },
        surface: {
          DEFAULT: '#0a0a0b',
          light: '#111113',
          dark: '#050507',
        },
        muted: {
          DEFAULT: '#6b7280',
          light: '#9ca3af',
          dark: '#4b5563',
        },
      },
      fontFamily: {
        sans: ['"Inter Tight"', 'Inter', 'sans-serif'],
        serif: ['"Instrument Serif"', 'ui-serif', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', '"Roboto Mono"', 'monospace'],
        work: ['"Work Sans"', 'sans-serif'],
      },
      borderRadius: {
        'xl-sm': '4px',
        'xl-md': '8px',
        'xl-lg': '12px',
        'xl-xl': '16px',
      },
      spacing: {
        'section': '6rem',
        'section-lg': '8rem',
        'container': '80rem',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'swift': 'cubic-bezier(0.32, 0.72, 0, 1)',
        'in-out-cubic': 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(0, 233, 250, 0.15)',
        'glow-lg': '0 0 40px rgba(0, 233, 250, 0.2)',
        'glow-hover': '0 0 30px rgba(0, 233, 250, 0.3)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.4)',
      },
      backdropBlur: {
        'xs': '2px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
        'slide-up': 'slide-up 0.5s ease-out',
        'fade-in': 'fade-in 0.6s ease-out',
        // Game Studio microsite (keyframes defined in game-studio.css)
        'marquee': 'gs-marquee var(--marquee-duration, 40s) linear infinite',
        'marquee-rev': 'gs-marquee-rev var(--marquee-duration, 40s) linear infinite',
        'blink': 'gs-blink 1.1s steps(1, end) infinite',
        'ping-slow': 'gs-ping-slow 2.2s cubic-bezier(0, 0, 0.2, 1) infinite',
        'spin-slow': 'gs-spin-slow 16s linear infinite',
        'shake': 'gs-shake 0.55s cubic-bezier(0.36, 0.07, 0.19, 0.97) both',
        'scan': 'gs-scan 2.8s linear infinite',
        'eq': 'gs-eq 0.8s ease-in-out infinite alternate',
        'scrollcue': 'gs-scrollcue 1.8s ease-in-out infinite',
        'letter': 'gs-letter-in 0.9s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0, 233, 250, 0.15)' },
          '50%': { boxShadow: '0 0 40px rgba(0, 233, 250, 0.3)' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'gs-marquee': {
          from: { transform: 'translate3d(0,0,0)' },
          to: { transform: 'translate3d(-50%,0,0)' },
        },
        'gs-marquee-rev': {
          from: { transform: 'translate3d(-50%,0,0)' },
          to: { transform: 'translate3d(0,0,0)' },
        },
        'gs-blink': {
          '0%, 55%': { opacity: '1' },
          '56%, 100%': { opacity: '0' },
        },
        'gs-ping-slow': {
          '0%': { transform: 'scale(1)', opacity: '0.7' },
          '80%, 100%': { transform: 'scale(2.8)', opacity: '0' },
        },
        'gs-spin-slow': { to: { transform: 'rotate(360deg)' } },
        'gs-shake': {
          '10%, 90%': { transform: 'translate3d(-2px,0,0)' },
          '20%, 80%': { transform: 'translate3d(4px,0,0)' },
          '30%, 50%, 70%': { transform: 'translate3d(-8px,0,0)' },
          '40%, 60%': { transform: 'translate3d(8px,0,0)' },
        },
        'gs-scan': {
          from: { top: '-10%' },
          to: { top: '110%' },
        },
        'gs-eq': {
          from: { transform: 'scaleY(0.2)' },
          to: { transform: 'scaleY(1)' },
        },
        'gs-scrollcue': {
          '0%': { transform: 'translateY(0)', opacity: '0' },
          '30%': { opacity: '1' },
          '100%': { transform: 'translateY(18px)', opacity: '0' },
        },
        'gs-letter-in': {
          from: { transform: 'translate3d(0,110%,0)' },
          to: { transform: 'none' },
        },
      },
    },
  },
  plugins: [],
};
