/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        paper: {
          DEFAULT: '#FAF8F5',
          subtle: '#F3EFE8',
          border: '#E4E0D8',
        },
        ink: {
          DEFAULT: '#18181B',
          muted: '#52525B',
        },
        cobalt: {
          DEFAULT: '#1D4ED8',
          soft: '#EFF6FF',
          dark: '#3B82F6',
        },
        kilat: {
          DEFAULT: '#D97706',
          soft: '#FEF3C7',
        },
      },
    },
  },
  plugins: [],
};
