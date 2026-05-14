import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // InmobiliAR: slate profesional + teal/cyan inmobiliario
        brand: {
          50: '#f5f8fa',
          100: '#e6edf3',
          200: '#c8d4df',
          300: '#9eb1c2',
          400: '#6d8499',
          500: '#445b73',
          600: '#2f4458',
          700: '#1f3142',
          800: '#142231',
          900: '#0b1622',
        },
        accent: {
          400: '#6ee7d7',
          500: '#2dd4bf',
          600: '#0d9488',
          700: '#0f766e',
        },
        danger: {
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
        },
      },
      fontFamily: {
        sans: ['ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};

export default config;
