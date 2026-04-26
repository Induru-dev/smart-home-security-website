/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary:          '#0a0f1a',
        secondary:        '#0d1b2a',
        surface:          '#112240',
        'border-dim':     '#1e2d40',
        'accent-blue':    '#00b4ff',
        'accent-green':   '#00ff88',
        'text-muted':     '#8892a4',
        'text-dim':       '#4a5568',
      },
      fontFamily: {
        sans: ['Space Grotesk', 'system-ui', 'sans-serif'],
        mono: ['Space Mono', 'Courier New', 'monospace'],
      },
      boxShadow: {
        accent:       '0 0 20px rgba(0, 180, 255, 0.15)',
        'accent-lg':  '0 0 40px rgba(0, 180, 255, 0.2)',
        'green-glow': '0 0 20px rgba(0, 255, 136, 0.15)',
        card:         '0 4px 24px rgba(0, 0, 0, 0.4)',
      },
      animation: {
        'fade-up':    'fadeUp 0.8s ease-out forwards',
        'dot-drift':  'dotDrift 25s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        dotDrift: {
          '0%':   { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '40px 40px' },
        },
      },
    },
  },
  plugins: [],
}
