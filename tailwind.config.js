/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        grafite: {
          DEFAULT: '#2B2D33',
          700: '#3A3D45',
          500: '#5B5F69',
        },
        offwhite: '#F7F7F5',
        cinza: '#EEEFEC',
        petroleo: {
          DEFAULT: '#2F7F86',
          dark: '#246469',
          light: '#E6F1F2',
        },
        whatsapp: {
          DEFAULT: '#25D366',
          dark: '#1EBE5A',
        },
      },
      fontFamily: {
        display: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(43, 45, 51, 0.18)',
        card: '0 4px 20px -8px rgba(43, 45, 51, 0.14)',
      },
    },
  },
  plugins: [],
}
