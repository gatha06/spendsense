/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#254C3A',
          dark: '#1B382A',
          light: '#33654E',
          soft: '#EAF1EC',
        },
        sage: {
          DEFAULT: '#78977D',
          light: '#A5BDA9',
          soft: '#EFF4F0',
        },
        ivory: {
          DEFAULT: '#FAF9F4',
          dark: '#F2EFE6',
          card: '#FFFFFF',
        },
        butter: {
          DEFAULT: '#E9D38A',
          dark: '#D4B963',
          soft: '#FCF6E2',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(37, 76, 58, 0.05), 0 1px 2px -1px rgba(37, 76, 58, 0.04)',
        'card-hover': '0 10px 25px -5px rgba(37, 76, 58, 0.08), 0 4px 10px -4px rgba(37, 76, 58, 0.04)',
      },
    },
  },
  plugins: [],
};
