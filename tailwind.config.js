/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          dark:   '#0d0c0b',
          muted:  '#1a1714',
          text:   '#e8dfc8',
          rust:   '#b85c38',
          cream:  '#f5ede0',
          warm:   '#c8b89a',
          faint:  '#2a2420',
          card:   '#1d1a17',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans:  ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.25em',
      },
    },
  },
  plugins: [],
}


