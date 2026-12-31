/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FAF7F2',
          100: '#F3EDE2',
          200: '#E6DDD0',
          300: '#D4C7B4',
        },
        forest: {
          50: '#EAF2EE',
          100: '#CFE2D8',
          200: '#9FC5B2',
          500: '#2E7058',
          600: '#245B47',
          700: '#1F4E3D',
          800: '#16382C',
          900: '#0E241C',
        },
        terracotta: {
          50: '#FDF1ED',
          100: '#F9DDD3',
          500: '#D66A4A',
          600: '#C45D3E',
          700: '#A84B30',
        },
        charcoal: {
          400: '#8A9490',
          500: '#646E6A',
          600: '#4A524F',
          700: '#343B38',
          800: '#272D2B',
          900: '#1E2422',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Lora', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(30, 36, 34, 0.06)',
        card: '0 8px 28px -6px rgba(30, 36, 34, 0.08)',
      },
    },
  },
  plugins: [],
};
