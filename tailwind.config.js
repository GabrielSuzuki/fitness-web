/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#14161A',        // page background — charcoal, not pure black
        surface: '#1D2024',    // cards
        raised: '#24282D',     // pressed/active surfaces
        hairline: '#2C3036',   // borders
        chalk: '#ECE8DF',      // primary text — warm off-white
        smoke: '#8B9096',      // muted text
        plate: '#F2B705',      // amber accent — primary actions, active state
        iron: '#C1443B',       // muted red — PRs, over-target flags
      },
      fontFamily: {
        display: ['"Oswald"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
