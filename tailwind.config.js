/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Archivo Variable"', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#12261F',
        muted: '#4C6058',
        pine: { DEFAULT: '#0E3B30', light: '#1D5446', pale: '#B5CDC4' },
        leaf: '#0A6B4F',
        sun: '#F6D55C',
        mist: '#EEF3F0',
        line: '#D3DED8',
        before: '#A9B9B1',
      },
    },
  },
  plugins: [],
}
