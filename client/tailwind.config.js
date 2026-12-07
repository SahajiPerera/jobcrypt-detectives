/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Shared theme. Use these names, not raw hex.
        charcoal: { 900: '#14161a', 800: '#1c1f25', 700: '#262a32', 600: '#323742' },
        amber: { crypt: '#f5a524' },
        blood: { crypt: '#d64545' },
        bone: '#e8e4d9',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
