/** @type {import('tailwindcss').Config} */
module.exports = {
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
