/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FAF7F1',
          100: '#F4EEE2',
          200: '#E8DECB',
          300: '#D8C8AC',
        },
        sea: {
          50: '#F1F6F6',
          100: '#DDEAEA',
          200: '#B9D2D3',
          300: '#86B0B3',
          400: '#4F878D',
          500: '#2E666D',
          600: '#1F4E56',
          700: '#163C43',
          800: '#102E34',
          900: '#0B2227',
          950: '#071619',
        },
        terracotta: {
          50: '#FBF2ED',
          100: '#F5E0D5',
          200: '#E8BEA8',
          300: '#DA9A7C',
          400: '#CC7857',
          500: '#B85C38',
          600: '#9E4A2C',
          700: '#7E3B25',
          800: '#5F2E1F',
        },
        olive: {
          50: '#F4F6F0',
          100: '#EEF1E8',
          500: '#6B7A5A',
          700: '#4A563F',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
      },
      borderRadius: {
        card: '0.75rem',
      },
      boxShadow: {
        soft: '0 20px 45px -28px rgba(11, 34, 39, 0.35)',
      },
    },
  },
  plugins: [],
};
