/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/**/*.{html,js,svelte,ts}',
    './index.html'
  ],
  theme: {
    extend: {
      colors: {
        coral: '#FE947C',
        peach: '#EDA595',
        indigo: '#6966DA',
        navy: '#131322',
        'dark-navy': '#252446',
        'mid-navy': '#1D1D33',
        'light-bg': '#F3F3FA',
        'soft-purple': '#EFEFFF',
        'dark-surface': '#1E1D3A',
        'dark-border': '#35346A',
        'bluegray': {
          50: '#F8F8FC',
          100: '#F0F0F8',
          200: '#E2E2EE',
          300: '#CDCDD9',
          400: '#A5A5B8',
          500: '#7E7E94',
          600: '#5E5E72',
          700: '#454558',
          800: '#303042',
          900: '#1F1F30',
          950: '#141422',
        },
      },
      fontFamily: {
        'title': ['"Titillium Web"', 'sans-serif'],
        'body': ['"Work Sans"', 'sans-serif'],
      },
      fontSize: {
        'title-xl': ['32px', '40px'],
        'title-lg': ['24px', '24px'],
        'title-md': ['18px', '24px'],
        'body-lg': ['20px', '24px'],
        'body-md': ['18px', '24px'],
        'body-base': ['16px', '24px'],
      },
    },
  },
  plugins: [],
}
