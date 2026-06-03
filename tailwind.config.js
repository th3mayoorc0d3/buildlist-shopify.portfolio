/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brutalist: {
          black: '#000000',
          white: '#FAFAFA',
          cream: '#F5F1EB',
          lime: '#22C55E',
          yellow: '#FFD700',
          dark: '#1A1A1A',
        },
      },
      fontFamily: {
        display: ['Inter', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      fontSize: {
        '7xl': ['5rem', { lineHeight: '1.1' }],
        '8xl': ['6rem', { lineHeight: '1.1' }],
        '9xl': ['8rem', { lineHeight: '1.1' }],
      },
      fontWeight: {
        700: '700',
        800: '800',
        900: '900',
      },
      spacing: {
        128: '32rem',
        144: '36rem',
      },
      boxShadow: {
        brutal: '8px 8px 0px rgba(0, 0, 0, 0.1)',
        'brutal-md': '4px 4px 0px rgba(0, 0, 0, 0.05)',
        'brutal-lg': '12px 12px 0px rgba(0, 0, 0, 0.15)',
        'brutal-xl': '16px 16px 0px rgba(0, 0, 0, 0.2)',
      },
      borderWidth: {
        3: '3px',
        4: '4px',
        6: '6px',
      },
    },
  },
  plugins: [],
};
