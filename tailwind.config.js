/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  future: {
    hoverOnlyWhenSupported: true,
  },
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palette Primary from GALSA Rent Design System
        cta: {
          50: 'rgb(var(--color-cta-50-rgb) / <alpha-value>)',
          100: 'rgb(var(--color-cta-100-rgb) / <alpha-value>)',
          200: '#B8D3FF',
          300: '#8EB5FF',
          400: '#618BFF',
          500: '#3D63FF',
          600: '#1B36FF',
          700: '#1F34F2',
          800: '#1125C2',
          900: '#182A97',
          950: '#0E1658',
          DEFAULT: '#3D63FF',
        },
        surface: 'rgb(var(--color-surface-rgb) / <alpha-value>)',
        subtle: 'rgb(var(--color-subtle-rgb) / <alpha-value>)',
        canvas: 'rgb(var(--color-canvas-rgb) / <alpha-value>)',
        edge: 'rgb(var(--color-edge-rgb) / <alpha-value>)',
        'edge-light': 'rgb(var(--color-edge-light-rgb) / <alpha-value>)',
        ink: {
          900: 'rgb(var(--color-ink-900-rgb) / <alpha-value>)',
          800: 'rgb(var(--color-ink-800-rgb) / <alpha-value>)',
          700: 'rgb(var(--color-ink-700-rgb) / <alpha-value>)',
          600: 'rgb(var(--color-ink-600-rgb) / <alpha-value>)',
          500: 'rgb(var(--color-ink-500-rgb) / <alpha-value>)',
          400: 'rgb(var(--color-ink-400-rgb) / <alpha-value>)',
        },
      },
      fontFamily: {
        sans: [
          '"Inter"',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        heading: [
          '"Google Sans"',
          '"Google Sans Display"',
          '"Inter"',
          'system-ui',
          'sans-serif',
        ],
      },
      fontSize: {
        'hero-mobile': ['var(--text-hero-mobile)', { lineHeight: '1.08' }],
        'hero-desktop': ['var(--text-hero-desktop)', { lineHeight: '1.08' }],
      },
      boxShadow: {
        'search': '0 4px 20px -2px rgba(0, 0, 0, 0.06), 0 0 1px 1px rgba(0, 0, 0, 0.04)',
        'dropdown': '0 16px 36px -8px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(0, 0, 0, 0.05)',
        'float': '0 20px 40px -10px rgba(0, 0, 0, 0.12)',
      },
    },
  },
  plugins: [],
};
