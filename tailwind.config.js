/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: { 950: '#0A1326', 900: '#0E1B33', 800: '#14264A', 700: '#1C3563', 100: '#E4E9F2' },
        gold: { DEFAULT: '#B08D3C', light: '#D4B66A', dark: '#8A6D2B' },
        charcoal: { DEFAULT: '#2B2F36', soft: '#555B66' },
        paper: '#F7F7F5',
        rule: '#D9DCE1',
      },
      fontFamily: {
        serif: ['Newsreader', 'Georgia', 'Cambria', 'serif'],
        sans: ['"Public Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      maxWidth: { prose: '68ch' },
    },
  },
  plugins: [],
};
