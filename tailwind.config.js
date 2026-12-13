/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        red: {
          DEFAULT: '#C41E3A',
          bright: '#E63946',
        },
        black: {
          DEFAULT: '#0d0d0d',
          2: '#111111',
          3: '#161616',
        },
      },
      fontSize: {
        '10xl': ['10rem', { lineHeight: '0.9' }],
        '9xl': ['8rem', { lineHeight: '0.9' }],
      },
      letterSpacing: {
        'widest2': '0.3em',
      },
    },
  },
  plugins: [],
}
