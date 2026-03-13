import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './app.vue',
  ],
  theme: {
    extend: {
      colors: {
        val: {
          bg: '#0F1923',
          surface: '#1A2634',
          card: '#1F2F3D',
          border: '#2A3F52',
          red: '#FF4655',
          'red-dark': '#BD3944',
          purple: '#7B5EA7',
          'purple-light': '#C89BE0',
          yellow: '#F0B27A',
          teal: '#00C2C2',
          green: '#5CB85C',
          'text-primary': '#ECE8E1',
          'text-secondary': '#9AACB8',
          'text-muted': '#4D6070',
        },
      },
      fontFamily: {
        heading: ['Rajdhani', 'sans-serif'],
        mono: ['Rajdhani', 'monospace'],
      },
      backgroundImage: {
        'gradient-val': 'linear-gradient(135deg, #FF4655 0%, #7B5EA7 100%)',
        'gradient-card': 'linear-gradient(180deg, #1F2F3D 0%, #0F1923 100%)',
      },
      boxShadow: {
        'val-red': '0 0 20px rgba(255, 70, 85, 0.3)',
        'val-purple': '0 0 20px rgba(123, 94, 167, 0.3)',
        'val-glow': '0 0 40px rgba(255, 70, 85, 0.15)',
        'card': '0 4px 24px rgba(0, 0, 0, 0.4)',
      },
    },
  },
  plugins: [],
} satisfies Config
