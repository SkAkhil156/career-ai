/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
      },
      colors: {
        bg: '#0d0f14',
        surface: '#141720',
        surface2: '#1c2030',
        surface3: '#222840',
        accent: '#6c63ff',
        accent2: '#00d4aa',
        accent3: '#ff6b6b',
        accent4: '#ffa94d',
        border: '#2a2f4a',
        text: {
          DEFAULT: '#e8eaf0',
          2: '#8b90a8',
          3: '#4a5070',
        },
      },
    },
  },
  plugins: [],
};