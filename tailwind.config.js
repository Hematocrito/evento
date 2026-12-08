/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Libre Franklin"', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy: {
          50: '#f5f1fd',
          100: '#e9e0fa',
          200: '#d6c7f5',
          300: '#bba2ee',
          400: '#9b76e3',
          500: '#7c4fd1',
          600: '#6639b3',
          700: '#522d90',
          800: '#3d2270',
          900: '#140d20',
          950: '#0b0712',
        },
        lilac: {
          50: '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
        },
        amber: {
          50: '#fffbea',
          100: '#fff2c6',
          200: '#ffe08a',
          300: '#ffca4d',
          400: '#ffb020',
          500: '#f59300',
          600: '#d97400',
          700: '#b45509',
          800: '#92400e',
          900: '#78350f',
        },
        slate: {
          50: '#f6f7f8',
          100: '#eceff2',
          200: '#d4dae1',
          300: '#adb9c8',
          400: '#8194a9',
          500: '#62778f',
          600: '#4e5f76',
          700: '#404d60',
          800: '#384251',
          900: '#202631',
          950: '#141821',
        },
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'count-pulse': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.06)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
        'count-pulse': 'count-pulse 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
